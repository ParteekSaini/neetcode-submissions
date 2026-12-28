// class Node {
//   constructor(val, next = null, random = null) {
//       this.val = val;
//       this.next = next;
//       this.random = random;
//   }
// }

class Solution {
    /**
     * @param {Node} head
     * @return {Node}
     */
    copyRandomList(head) {

        let oldToCopy = new Map([[null, null]]);
        let curr = head;
        let copy = new Node();
        while(curr)
        {
            copy = new Node(curr.val);
            oldToCopy.set(curr, copy)
            curr = curr.next;
        }
        curr = head;

        while(curr)
        {
            copy = oldToCopy.get(curr);
            copy.next = oldToCopy.get(curr.next);
            copy.random = oldToCopy.get(curr.random);
            curr = curr.next;
        }
        return oldToCopy.get(head);
    }
}
