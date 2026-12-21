export const details = {
  'custom-software': {
    image: 'software', challenge: 'Requests get lost in email',
    example: 'A repair request comes in by phone. The office writes it down, but the person booking visits never sees it. By Friday the customer has called twice.',
    steps: [
      ['Keep one job record', 'Record the request once, with a due date, a person responsible and the next action.'],
      ['Show each person their list', 'The office can check overdue visits. Technicians can open the job details and mark a visit complete from a phone.'],
      ['Make handovers visible', 'If a visit needs a spare part, keep it on the waiting list until someone confirms the part has arrived.'],
    ],
    prepare: 'Bring a blank job sheet and tell us what usually happens when a job changes hands.',
  },
  'ai-solutions': {
    image: 'ai', challenge: 'Staff spend too long looking up answers',
    example: 'A new member of staff needs to explain a refund. The shared folder holds several versions of the policy, each with a different deadline.',
    steps: [
      ['Choose the right material', 'Identify the current guides and decide which staff members can read each one.'],
      ['Show the source', 'Let staff ask a question in everyday language and open the passage behind a suggested answer.'],
      ['Leave room for doubt', 'When documents disagree or leave something out, route the question to a person who can decide. Test difficult questions before launch.'],
    ],
    prepare: 'Choose three questions staff often ask and the documents they should use to answer them.',
  },
  automation: {
    image: 'automation', challenge: 'Paperwork takes up the afternoon',
    example: 'At the end of each day someone opens supplier emails, checks the amounts against purchase orders and passes exceptions to a manager.',
    steps: [
      ['Pick one repeated step', 'Start with a task that follows a clear rule, such as matching an invoice to an order number.'],
      ['Flag differences', 'Show the expected and actual amounts together so staff can quickly find the reason for a mismatch.'],
      ['Keep approval with your team', 'Only move an invoice forward when the checks you agreed on are complete. Keep a record of who approved it.'],
    ],
    prepare: 'Estimate how often you repeat the task and bring an example of a case that needs a judgement call.',
  },
  'web-saas': {
    image: 'web', challenge: 'Customers have to call to book',
    example: 'People want to book evening classes after the office closes. By the time someone returns their call, the class may be full.',
    steps: [
      ['Make availability clear', 'Show dates, fees and remaining places on a page people can use easily from a phone.'],
      ['Handle the last place', 'Check availability again before confirming. Offer a waiting list if another customer took the last spot.'],
      ['Let people make changes', 'Give customers a way to reschedule or cancel and let staff see the updated class list.'],
    ],
    prepare: 'Describe the most important thing a customer should be able to do on your site and what should happen afterwards.',
  },
  'api-systems': {
    image: 'systems', challenge: 'The same order gets typed in twice',
    example: 'The shop sells its last item. The website still shows it in stock because staff update the online count at closing time.',
    steps: [
      ['Choose the master record', 'Agree which system owns each fact, such as the stock count, sale price or delivery address.'],
      ['Pass changes between tools', 'Check what the existing tools allow. A completed sale could update stock and send the order details to accounts.'],
      ['Catch missed updates', 'If a connection drops, show staff which orders are waiting. Check for duplicates before trying again.'],
    ],
    prepare: 'List the tools you use and one piece of information that your team copies between them.',
  },
};
