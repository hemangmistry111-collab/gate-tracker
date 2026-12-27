# Contributing to GATE Tracker

GATE Tracker helps students plan their preparation and review practice results. A useful contribution can be as small as a reproducible bug report, a corrected topic with a source, or a test that catches a scoring mistake.

## Try the mock calculator

Open [public/mock-score.html](public/mock-score.html) in a browser from your local copy. When the Next.js app is running, visit `/mock-score.html`. This page works without an account, network connection, database, or API key. It keeps values in memory only.

Choose **Try example**. You should see 47 attempted questions and 53 marks from correct answers. Three wrong one-mark MCQs and two wrong two-mark MCQs cost 7/3 marks. The displayed total should be **50.67**. Change the target to 70 and the remaining gap should be **19.33**.

The calculator follows the [IIT Madras GATE 2027 marking scheme](https://gate2027.iitm.ac.in/question_paper_pattern). It accepts a custom question mix worth at most 100 attempted marks. It does not validate the composition of an official paper. Assume that each attempted question is scored normally, with no withdrawn questions or special adjustments.

## Before opening a pull request

1. Search existing issues and pull requests for the same change. Describe the problem and the expected outcome.
2. Fork the repository if you need a place to push changes. Create a branch from the latest `master`.
3. Keep the change focused. For syllabus or exam rule updates, link to the relevant official source and name the paper and year.
4. For scoring changes, run the following command with Node.js 20 or newer from the repository root. No package installation is needed for these tests.

   ```sh
   node --test tests/mock-score.test.cjs
   ```

5. Verify keyboard navigation and a narrow screen for interface changes. Check Reset, a negative result, and invalid counts. Include your test results and, when helpful, a screenshot with personal information removed.
6. Open the pull request against `master`. Describe what changed and why, including any limitations.

## Useful first contributions

- Add a regression test that proves a score is unchanged when the same counts are entered in a different order.
- Check the calculator with a screen reader and report any unclear field names, focus order or result announcements.
- Compare one subject's topic list with its official syllabus and submit a narrowly scoped correction with a source.

## Reporting bugs

Include the page, browser, device, steps, expected result and actual result. For a scoring issue, include the question counts and your hand calculation. Use made-up examples. Never include account credentials, API keys, private study logs or the contents of a local environment file.
