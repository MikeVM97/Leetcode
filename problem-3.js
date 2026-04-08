// 3. Longest Substring Without Repeating Characters

// Dada una cadena "s", encuentra la longitud de la cadena más larga sin caracteres duplicados.

// Ejemplo 1:

// Entrada: s = "abcabcbb"
// Salida: 3
// Explicación: La respuesta es "abc", con una longitud de 3. "bca" y "cab" también son respuestas correctas.

// Ejemplo 2:

// Entrada: s = "bbbbb"
// Salida: 1
// Explicación: La respuesta es "b", con una longitud de 1.

// Ejemplo 3:

// Entrada: s = "pwwkew"
// Salida: 3
// Explicación: La respuesta es "wke", con una longitud de 3.
// Observe que la respuesta debe ser una subcadena; "pwke" es una subsecuencia, no una subcadena.

// Restricciones:

// 0 <= s.length <= 5 * 104

// "s" consta de letras, dígitos, símbolos y espacios en inglés.

function lengthOfLongestSubstring(s) {
  let left = 0;
  let max = 0;
  const set = new Set();

  for (let right = 0; right < s.length; right++) {
    while (set.has(s[right])) {
      set.delete(s[left]);
      left++;
    }

    set.add(s[right]);
    max = Math.max(max, right - left + 1);
  }

  return max;
}

function longest(s) {
  let left = 0;
  let max = 0;
  const map = new Map();
  for (let i = 0; i < s.length; i++) {
    // [clave,valor]
    // [p,0] [w,1] [w,2] [k,3] [e,4] [w,5]
    if (map.has(s[i])) {
      left = Math.max(map.get(s[i]) + 1, left);
    }
    map.set(s[i], i);
    max = Math.max(max, i - left + 1);
  }
  return max;
}

console.log(lengthOfLongestSubstring("abcabcbb")); // 3
console.log(lengthOfLongestSubstring("bbbb")); // 1
console.log(lengthOfLongestSubstring("pwwkew")); // 3
console.log(lengthOfLongestSubstring("abba")); // 2
console.log(lengthOfLongestSubstring("dvdf")); // 3
console.log(lengthOfLongestSubstring("au")); // 2
console.log(lengthOfLongestSubstring("abcb")); // 3
console.log(lengthOfLongestSubstring(" ")); // 1
