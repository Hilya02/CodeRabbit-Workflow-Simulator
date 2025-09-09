
import type { Step } from './types';

const originalCode = `
function getPremiumUsers(users) {
  const premiumUsers = [];
  for (let i = 0; i < users.length; i++) {
    if (users[i].subscription === 'premium' && users[i].isActive) {
      premiumUsers.push(users[i].name.toUpperCase());
    }
  }
  return premiumUsers;
}`;

const refactoredCode = `
function getPremiumUsers(users) {
  return users
    .filter(user => user.subscription === 'premium' && user.isActive)
    .map(user => user.name.toUpperCase());
}`;

const finalCode = `
function getPremiumUsers(users) {
  return users.reduce((acc, user) => {
    if (user.subscription === 'premium' && user.isActive) {
      acc.push(user.name.toUpperCase());
    }
    return acc;
  }, []);
}`;


export const STEPS: Step[] = [
  {
    id: 1,
    title: "Welcome to the CodeRabbit Workflow",
    shortTitle: "Introduction",
    description: "This interactive guide simulates how CodeRabbit reviews your code on GitHub. We'll walk through making a change, getting feedback in your IDE and on a pull request, and iterating on that feedback. Let's begin!",
  },
  {
    id: 2,
    title: "Step 1: Make a Meaningful Code Change",
    shortTitle: "Make Change",
    description: "You've been tasked with refactoring a function to make it more efficient and readable. Below is the original code and your proposed refactor using modern JavaScript array methods.",
    codeBlocks: [
      {
        title: "Before: `lib/users.js`",
        language: "js",
        code: originalCode,
      },
      {
        title: "After: `lib/users.js`",
        language: "js",
        code: refactoredCode,
      }
    ]
  },
  {
    id: 3,
    title: "Step 2: Commit & Get In-IDE Feedback",
    shortTitle: "In-IDE Review",
    description: "After staging your changes and before pushing, CodeRabbit's IDE extension provides instant feedback. It catches potential issues and suggests improvements right in your editor.",
    codeBlocks: [
       {
        title: "Your Change with In-IDE Suggestion",
        language: "js",
        code: refactoredCode,
        highlightedLines: [2, 3, 4]
      }
    ],
    feedback: [
      {
        type: "ide",
        author: { name: "CodeRabbit (IDE)", avatar: "coderabbit" },
        content: "💡 **Performance Tip:** Chaining `.filter()` and `.map()` creates an intermediate array. For large datasets, consider using a single `.reduce()` to improve memory efficiency."
      }
    ]
  },
  {
    id: 4,
    title: "Step 3: Open a Pull Request",
    shortTitle: "Open PR",
    description: "Confident with your local changes, you push the commit and open a pull request on GitHub. This triggers a comprehensive review from the CodeRabbit GitHub App.",
  },
  {
    id: 5,
    title: "Step 4: Review GitHub Feedback",
    shortTitle: "GitHub Review",
    description: "Once the review is complete, CodeRabbit posts a summary and inline comments directly on your pull request, providing context and actionable suggestions.",
    feedback: [
      {
        type: "summary",
        author: { name: "coderabbitai", avatar: "coderabbit" },
        content: `### CodeRabbit Review 🐇

**Summary:**
Great refactor! The use of \`.filter()\` and \`.map()\` significantly improves readability over the original \`for\` loop.

**Suggestions:**
- **Performance:** For very large user arrays, the chained methods could be slightly less performant due to the creation of an intermediate array. An alternative using \`.reduce()\` is suggested inline. This is a minor point unless you're processing millions of records.

Overall, this is a solid improvement. Well done!`
      }
    ],
    codeBlocks: [
      {
        title: "PR Conversation: `lib/users.js`",
        language: "js",
        code: refactoredCode,
        inlineComment: {
          line: 2,
          comment: "Consider using `.reduce()` here to avoid creating an intermediate array. It can be more memory-efficient for very large arrays."
        }
      }
    ]
  },
  {
    id: 6,
    title: "Step 5: Push a Follow-up Commit",
    shortTitle: "Follow-up",
    description: "Based on the feedback, you make one more improvement to use `.reduce()`. CodeRabbit automatically reviews the new commit and updates its feedback on the same PR.",
    codeBlocks: [
      {
        title: "Final Version: `lib/users.js`",
        language: "js",
        code: finalCode,
      }
    ],
    feedback: [
      {
        type: "summary",
        author: { name: "coderabbitai", avatar: "coderabbit" },
        content: `✅ Thanks for addressing the suggestion! This implementation is now more memory-efficient. The PR looks good to merge. LGTM! 👍`
      }
    ]
  }
];
