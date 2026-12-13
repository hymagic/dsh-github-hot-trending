/** GitHub linguist 语言色，仅用于表格里的语言色点；未知语言回落中性灰。 */
const COLORS: Record<string, string> = {
  TypeScript: '#3178c6', JavaScript: '#f1e05a', Python: '#3572A5', Go: '#00ADD8', Rust: '#dea584',
  Java: '#b07219', 'C++': '#f34b7d', 'C#': '#178600', C: '#555555', Ruby: '#701516', PHP: '#4F5D95',
  Swift: '#F05138', Kotlin: '#A97BFF', Dart: '#00B4AB', Shell: '#89e051', 'Jupyter Notebook': '#DA5B0B',
  HTML: '#e34c26', CSS: '#563d7c', Vue: '#41b883', Svelte: '#ff3e00', Zig: '#ec915c', Lua: '#000080',
  'Objective-C': '#438eff', Scala: '#c22d40', Haskell: '#5e5086', Elixir: '#6e4a7e', Clojure: '#db5855',
  Perl: '#0298c3', R: '#198CE7', Julia: '#a270ba', Nim: '#ffc200', OCaml: '#3be133', MATLAB: '#e16737',
  MDX: '#fcb32c', SCSS: '#c6538c', Astro: '#ff5a03', 'F#': '#b845fc', Erlang: '#B83998', Solidity: '#AA6746',
  PowerShell: '#012456', Dockerfile: '#384d54', Makefile: '#427819', 'Vim Script': '#199f4b',
};

export function languageColor(name: string): string {
  if (!name) return '#9ca3af';
  const hit = COLORS[name];
  if (hit) return hit;
  // 未收录的语言：用名字哈希生成一个稳定的柔和色，避免整列灰成一片。
  let h = 0;
  for (let i = 0; i < name.length; i += 1) h = (h * 31 + name.charCodeAt(i)) % 360;
  return 'hsl(' + h + ', 52%, 46%)';
}
