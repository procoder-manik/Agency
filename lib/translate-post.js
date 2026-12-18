import 'server-only';
import { askAIx, aiConfig, aiReady } from './ai';
import { WRITING_RULES_BN, cleanText } from './humanize';
import { splitForTranslation } from './translate-split';

/* One piece of an English article in natural Bangla. Headings, lists, tables, links and pictures keep their Markdown. */
export async function toBangla(text, { kind = 'content', cfg } = {}) {
  const one = kind === 'title' ? 'It is the title of an article: answer with one line, no quotes and no full stop.' : kind === 'excerpt' ? 'It is the short summary of an article: answer with one paragraph.' : 'It is a part of an article in Markdown: keep every heading level, list, table, link address, image and code exactly as it is and translate only the words.';
  const system = `You translate articles for business owners in Bangladesh.\n${WRITING_RULES_BN}\n${one}\nKeep brand and product names and common web words (website, domain, hosting, SEO, Google) the way Bangladeshi readers write them. Do not add, remove or explain anything. Output only the translation.`;
  const r = await askAIx({ system, user: text, maxTokens: 5000, temperature: 0.4, cfg: cfg || (await aiConfig()), budgetMs: 50000 });
  return cleanText(r.text, 'Bengali').replace(/^##\s+(?:Frequently asked questions|FAQs?|সচরাচর.*|প্রায়শই.*|বারবার.*)\s*$/gim, '## সাধারণ প্রশ্ন');
}

/* Publishing an English article adds its Bangla version by itself when an AI key is saved. Runs after the answer was sent; never blocks a save. */
export async function translateNewPost(M, post) {
  try {
    if (!post?.published || post.kind === 'update' || post.bn?.content?.trim() || /[\u0980-\u09ff]{3}/.test(post.title) || String(post.content || '').length < 300) return false;
    const cfg = await aiConfig();
    if (!cfg.chain.some(aiReady)) return false;
    const title = await toBangla(post.title, { kind: 'title', cfg });
    const excerpt = post.excerpt ? await toBangla(post.excerpt, { kind: 'excerpt', cfg }) : '';
    const parts = [];
    for (const part of splitForTranslation(post.content)) parts.push(await toBangla(part, { cfg }));
    const r = await M.updateOne({ _id: post._id, content: post.content, 'bn.content': { $in: [null, ''] } }, { $set: { bn: { title, excerpt, content: parts.join('\n\n') } } });
    return r.modifiedCount > 0;
  } catch (e) { console.error('[bangla] translation skipped:', e.message); return false; }
}
