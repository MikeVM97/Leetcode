// 2. Add Two Numbers

// Se te proporcionan dos listas enlazadas no vacías que representan dos números enteros no negativos. Los dígitos están almacenados en orden inverso, y cada nodo contiene un solo dígito. Suma los dos números y devuelve la suma como una lista enlazada.

// Puede suponer que los dos números no contienen ningún cero inicial, excepto el propio número 0.

// Example 1:

// Input: l1 = [2,4,3], l2 = [5,6,4]
// Output: [7,0,8]
// Explanation: 342 + 465 = 807.

// Example 2:

// Input: l1 = [0], l2 = [0]
// Output: [0]

// Example 3:

// Input: l1 = [9,9,9,9,9,9,9], l2 = [9,9,9,9]
// Output: [8,9,9,9,0,0,0,1]

// Restricciones:

// El número de nodos en cada lista enlazada está en el rango [1, 100].
// 0 <= Node.val <= 9
// Se garantiza que la lista representa un número sin ceros iniciales.

// Definición del nodo
class ListNode {
  constructor(val = 0, next = null) {
    this.val = val;
    this.next = next;
  }
}

// Función para crear una linked list desde un array
function createList(arr) {
  let dummy = new ListNode(0);
  let current = dummy;

  for (let num of arr) {
    current.next = new ListNode(num);
    current = current.next;
  }

  return dummy.next;
}

// Función para imprimir la lista (debug)
function printList(head) {
  let current = head;
  let result = [];

  while (current) {
    result.push(current.val);
    current = current.next;
  }

  console.log(result.join(" -> "));
}

// 🔥 FUNCIÓN QUE TIENES QUE RESOLVER
function addTwoNumbers(l1, l2) {
  let dummy = new ListNode(0); // nodo inicial falso
  let current = dummy;

  let c1 = l1;
  let c2 = l2;
  let carry = 0;

  while (c1 !== null || c2 !== null) {
    const val1 = c1 ? c1.val : 0;
    const val2 = c2 ? c2.val : 0;

    const sum = val1 + val2 + carry;

    carry = Math.floor(sum / 10);

    // 🔥 aquí creas el nodo directamente
    current.next = new ListNode(sum % 10);

    // avanzas el puntero de la nueva lista
    current = current.next;

    // avanzas las listas originales
    if (c1) c1 = c1.next;
    if (c2) c2 = c2.next;
  }

  // si sobra carry
  if (carry > 0) {
    current.next = new ListNode(carry);
  }

  // ⚠️ devolvemos el siguiente del dummy (no el dummy)
  return dummy.next;
}

// 🧪 CASO DE PRUEBA
const l1 = createList([2, 4, 3]); // representa 342
const l2 = createList([5, 6, 4]); // representa 465

const result = addTwoNumbers(l1, l2);

// Resultado esperado: 7 -> 0 -> 8 (807)
printList(result);

// console.log(addTwoNumbers([2, 4, 3], [5, 6, 4]));
printList(addTwoNumbers(createList([0]), createList([0])));
printList(
  addTwoNumbers(createList([9, 9, 9, 9, 9, 9, 9]), createList([9, 9, 9, 9])),
);
