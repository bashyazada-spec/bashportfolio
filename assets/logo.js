(function () {
  var B_PATHS =
    '<path d="M 101 70 C 92 86, 75 100, 55 107 L 55 174 L 113 174 C 105 168, 101 158, 101 146 Z" fill="FILL"/>' +
    '<path d="M 34 101 C 20 101, 12 86, 12 70 C 12 45, 32 28, 54 28 C 72 28, 82 37, 82 48 C 82 60, 72 66, 60 66 C 50 66, 44 62, 36 63 C 25 65, 20 74, 21 84 C 22 93, 28 98, 36 98 C 55 96, 80 72, 102 55 C 114 46, 126 45, 138 47 C 162 50, 175 64, 174 82 C 173 98, 160 108, 144 112 C 166 118, 179 135, 178 156 C 177 184, 148 207, 102 208 C 58 209, 26 194, 18 168 C 12 146, 20 120, 40 113 L 45 113 L 45 160 C 39 160, 35 164, 35 171 C 35 185, 54 200, 82 200 C 110 200, 131 180, 131 150 C 131 132, 126 119, 119 114 C 115 112, 110 111, 106 110 C 112 109, 118 108, 121 106 C 128 100, 132 88, 131 78 C 130 66, 120 60, 108 61 C 96 62, 82 78, 66 91 C 52 100, 42 101, 34 101 Z" fill="FILL"/>';

  var A_PATH =
    '<path d="M 90 48 C 78 40, 62 38, 50 45 C 39 51, 38 62, 45 68 C 52 74, 62 70, 63 62 C 64 56, 59 53, 55 54 C 61 48, 74 48, 84 54 C 72 82, 54 126, 38 160 C 33 168, 26 172, 18 174 L 52 174 C 45 170, 44 162, 48 152 L 56 132 C 72 130, 90 130, 105 132 L 115 156 C 118 165, 113 171, 104 174 L 152 174 C 143 171, 138 164, 134 150 L 101 48 Z M 84 74 L 59 124 L 102 124 Z" fill="FILL" fill-rule="evenodd"/>';

  function svgUri(viewBox, inner, fill, bgRect) {
    var svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' +
      viewBox +
      '">' +
      (bgRect || '') +
      inner.replace(/FILL/g, fill) +
      '</svg>';
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  var rootStyle = document.documentElement.style;
  rootStyle.setProperty('--logo-mask', 'url("' + svgUri('8 20 173 195', B_PATHS, '#000') + '")');
  rootStyle.setProperty('--cap-a-mask', 'url("' + svgUri('14 20 142 195', A_PATH, '#000') + '")');

  var fav = document.querySelector('link[rel="icon"]');
  if (fav) {
    fav.href = svgUri(
      '-25 -2 240 240',
      B_PATHS,
      '#f5f3f5',
      '<rect x="-25" y="-2" width="240" height="240" rx="40" fill="#03191e"/>'
    );
  }

  function hydrateLogos() {
    var preloadLogo = document.querySelector('.preload_logo');
    if (preloadLogo && !preloadLogo.getAttribute('src')) {
      preloadLogo.src = svgUri('8 20 173 195', B_PATHS, '#f5f3f5');
    }

    var footerB = document.querySelector('#bash-logo .logo-b');
    if (footerB && !footerB.firstChild) {
      footerB.innerHTML = B_PATHS.replace(/FILL/g, 'currentColor');
    }

    var tplA = document.getElementById('svg-cap-a');
    if (tplA && !tplA.content.firstChild) {
      tplA.innerHTML =
        '<svg aria-hidden="true" class="cap-a" viewBox="14 20 142 195" xmlns="http://www.w3.org/2000/svg">' +
        A_PATH.replace(/FILL/g, 'currentColor') +
        '</svg>';
    }
  }

  hydrateLogos();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', hydrateLogos);
  }
})();