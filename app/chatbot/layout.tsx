import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: { absolute: 'VA Home Loan Chatbot Demo' },
  description: 'Client chatbot widget preview.',
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false },
  },
};

export default function ChatbotLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
