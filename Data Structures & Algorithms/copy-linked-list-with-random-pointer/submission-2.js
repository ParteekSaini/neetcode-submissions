class Solution {
    /**
     * @param {Node} head
     * @return {Node}
     */
    copyRandomList(head) {
        if (!head) return null;

        // 1. Insert each copy right after its original: A -> A' -> B -> B'
        let curr = head;
        while (curr) {
            const copy = new Node(curr.val, curr.next, null);
            curr.next = copy;
            curr = copy.next;
        }

        // 2. Wire up random pointers using the interleaved neighbor
        curr = head;
        while (curr) {
            if (curr.random) {
                curr.next.random = curr.random.next;
            }
            curr = curr.next.next;
        }

        // 3. Separate the original list and the copied list
        const copyHead = head.next;
        curr = head;
        while (curr) {
            const copy = curr.next;
            curr.next = copy.next;
            copy.next = copy.next ? copy.next.next : null;
            curr = curr.next;
        }

        return copyHead;
    }
}
