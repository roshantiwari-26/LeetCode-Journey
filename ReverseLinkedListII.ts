class ListNode {
  val: number;
  next: ListNode | null;
  constructor(val?: number, next?: ListNode | null) {
    this.val = val === undefined ? 0 : val;
    this.next = next === undefined ? null : next;
  }
}

function reverseBetween(
  head: ListNode | null,
  left: number,
  right: number,
): ListNode | null {
  if (!head || left === right) return head;

  const dummy = new ListNode(0, head);
  let leftPrev: ListNode = dummy;

  for (let i = 0; i < left - 1; i++) {
    leftPrev = leftPrev.next!;
  }

  let curr: ListNode | null = leftPrev.next;
  let prev: ListNode | null = null;

  for (let i = 0; i < right - left + 1; i++) {
    const nextTemp = curr!.next;
    curr!.next = prev;
    prev = curr;
    curr = nextTemp;
  }

  leftPrev.next!.next = curr;
  leftPrev.next = prev;

  return dummy.next;
}
