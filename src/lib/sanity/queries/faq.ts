export const FAQS_QUERY = `*[_type == "faq"] | order(order asc) {
  _id,
  "question": coalesce(question[$locale], question.en),
  "answer": coalesce(answer[$locale], answer.en),
}`;

export interface FaqListItem {
  _id: string;
  question: string;
  answer: string;
}
