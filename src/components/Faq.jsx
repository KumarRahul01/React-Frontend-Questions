import React, { useEffect, useState } from 'react';
import { FiChevronDown, FiChevronUp } from 'react-icons/fi';

const faqs = [
  {
    question: 'What is this app about?',
    answer: 'This app helps users track and improve their daily habits.',
  },
  {
    question: 'How do I reset my password?',
    answer:
      "Click on 'Forgot Password' on the login screen and follow instructions.",
  },
  {
    question: 'Can I use this app offline?',
    answer: 'Yes, some features are available offline after the initial setup.',
  },
];

function FaqAccordion() {
  const [quesIndex, setQuestionIndex] = useState(-1);
  const [showAnswer, setShowAnswer] = useState(false);

  const handleShowAns = (ind) => {
    console.log('index', ind);
    console.log('showans', showAnswer);

    if (quesIndex === ind) {
      setShowAnswer(false);
    } else {
      setShowAnswer(true);
      setQuestionIndex(ind);
    }
  };

  return (
    <div className="faq-container">
      <h2 className="faq-title">Frequently Asked Questions</h2>
      {faqs.map((faq, index) => (
        <div className="faq-item" data-testid={`faq-item-${index}`} key={index}>
          <button
            className="faq-question"
            data-testid={`faq-question-${index}`}
            onClick={() => handleShowAns(index)}
          >
            <span>{faq.question}</span>
            <span className="faq-icon" data-testid={`icon-down-${index}`}>
              <FiChevronDown />
            </span>
          </button>
          {quesIndex === index && showAnswer ? (
            <div
              style={{
                padding: '10px 20px',
                marginBottom: '1px',
                backgroundColor: '#ccc',
              }}
            >
              {faq.answer}
            </div>
          ) : (
            ''
          )}
        </div>
      ))}
    </div>
  );
}

export default FaqAccordion;
