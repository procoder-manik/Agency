import PageCubes from '@/components/site/agency/PageCubes';

/* Re-mounts on every navigation, so each public page gets a short entrance and its own set of 3D cubes. */
export default function Template({ children }) {
  return <><div className="page-enter">{children}</div><PageCubes /></>;
}
