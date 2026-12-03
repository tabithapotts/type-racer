# type-racer
TypeRacer will be a fun JavaScript typing test website with varying levels of difficulty. As
shown on our wireframes here, the site will also be responsive across all screen sizes.
[either screenshare or slide-tbc]
This application's primary goal is to help users improve their typing speed and accuracy.
It’s designed for those who are eager to enhance their typing skills
and focuses on providing a seamless experience across all devices.
To achieve this, we focused on what our users really need - An easy to use interface,
instant feedback on how they are doing, and a way to track their progress.
Ultimately, this app is designed to help its users
see their improvement and keep getting better at their own pace.

## User stories

### Project goal

To provide a tool for users to improve their typing speed.

### User goals

Users want to be able to:

1. Measure and improve their typing speed.
2. Know how to take the test.
3. Easily take the test.
4. Take a test relevant to their ability level.
5. Use the test on different devices.
6. See accurate results, including their words per minute (WPM).

Each story below follows the format **As a [type of user], I want [action], so that [benefit]**, with acceptance criteria that show when it is done.

### Prioritisation (MoSCoW)

| Priority | User stories |
| :-- | :-- |
| Must have | [US1 Timed test](https://github.com/tabithapotts/type-racer/issues/7), [US4 Clear instructions](https://github.com/tabithapotts/type-racer/issues/10), [US6 Simple controls](https://github.com/tabithapotts/type-racer/issues/12), [US9 Difficulty levels](https://github.com/tabithapotts/type-racer/issues/15), [US11 Responsive layout](https://github.com/tabithapotts/type-racer/issues/17), [US12 Accessible interface](https://github.com/tabithapotts/type-racer/issues/18), [US13 WPM calculation](https://github.com/tabithapotts/type-racer/issues/19), [US15 Results summary](https://github.com/tabithapotts/type-racer/issues/21) |
| Should have | [US2 Personal best](https://github.com/tabithapotts/type-racer/issues/8), [US3 Results history](https://github.com/tabithapotts/type-racer/issues/9), [US7 Live feedback](https://github.com/tabithapotts/type-racer/issues/13), [US14 Accuracy score](https://github.com/tabithapotts/type-racer/issues/20) |
| Could have | [US5 Collapsible instructions](https://github.com/tabithapotts/type-racer/issues/11), [US10 Random passages](https://github.com/tabithapotts/type-racer/issues/16) |
| Won't have this time | [US8 Keyboard shortcuts](https://github.com/tabithapotts/type-racer/issues/14) |

- **Must have:** the smallest set that gives a working test and covers every user goal. US12 is included because accessibility is part of the assessment.
- **Should have:** live feedback (US7) delivers the "instant feedback" promised in the project introduction, and the accuracy score (US14) adds to the WPM result; both are the first to add once the Must haves work. Personal best and results history both use localStorage; the personal best (a single number) is the simpler first step towards the history (a list).
- **Won't have this time:** keyboard shortcuts are left for a later version; US12 already makes every button work with the keyboard.

Each user story is tracked as an issue on the [Type Racer User Stories project board](https://github.com/users/tabithapotts/projects/4).

### Goal 1: Measure and improve typing speed

**US1: Timed test (Must have)**
As a user, I want the timer to start when I begin typing and stop when I finish, so that my result shows only my actual typing time.

- The timer starts on the first keystroke, not when the page loads.
- The timer stops when the user submits or completes the passage.

**US2: Personal best (Should have)**
As a returning user, I want to see my best WPM score, so that I know whether I am improving.

- The best score is saved in the browser (localStorage) and shown on the page.
- If a new result beats it, the user is told it is a new personal best.

**US3: Results history (Should have)**
As a returning user, I want to see my last few results, so that I can track my progress over time.

- The last five results are shown with their WPM, accuracy and difficulty.
- Results are saved in the browser (localStorage).

### Goal 2: Know how to take the test

**US4: Clear instructions (Must have)**
As a first-time user, I want short instructions on the page, so that I know what to do without guessing.

- The instructions are visible before the test starts.
- They explain how to start, type, finish and restart.

**US5: Collapsible instructions (Could have)**
As a returning user, I want to hide the instructions, so that the interface stays uncluttered.

- The instructions can be toggled open and closed.

### Goal 3: Easily take the test

**US6: Simple controls (Must have)**
As a user, I want clear Start, Stop and Retry buttons, so that I can control the test easily.

- The buttons are disabled when they cannot be used (for example, Stop before the test begins).

**US7: Live feedback (Should have)**
As a user, I want correct and incorrect words to be highlighted as I type, so that I can correct mistakes straight away.

- Correct words are shown in one colour and errors in another.
- Colour is not the only signal: errors also have an underline, so that colour-blind users can see them.

**US8: Keyboard shortcuts (Won't have this time)**
As a keyboard user, I want to start and restart with the keyboard, so that I do not have to reach for the mouse.

- Pressing Enter submits the test, and a shortcut (for example, Esc) restarts it.

### Goal 4: Take a test suited to their ability

**US9: Difficulty levels (Must have)**
As a user, I want to choose Easy, Medium or Hard, so that the test matches my skill level.

- Each level draws from its own set of passages (for example, short common words for Easy, and longer sentences with punctuation for Hard).
- The selected level is shown in the results.

**US10: Random passages (Could have)**
As a user, I want a different passage each time, so that I am testing my typing rather than memorising text.

- A new passage is chosen at random on each attempt.

### Goal 5: Use the test on different devices

**US11: Responsive layout (Must have)**
As a mobile or tablet user, I want the layout to fit my screen, so that I can take the test comfortably on any device.

- The layout works from 320px wide upwards, with no horizontal scrolling.
- The text input stays visible when the on-screen keyboard is open.

**US12: Accessible interface (Must have)**
As a user who relies on assistive technology, I want the site to work with a screen reader and keyboard, so that I can use it independently.

- All controls have labels, focus states are visible, and colour contrast meets WCAG AA.

### Goal 6: See accurate results, including WPM

**US13: WPM calculation (Must have)**
As a user, I want an accurate WPM score, so that I can trust my results.

- WPM is calculated by the standard method: characters typed ÷ 5 ÷ minutes taken.
- The result is rounded to a whole number.

**US14: Accuracy score (Should have)**
As a user, I want to see my accuracy as a percentage, so that I know whether I am sacrificing correctness for speed.

- Accuracy = correct characters ÷ total characters typed × 100.

**US15: Results summary (Must have)**
As a user, I want a clear results panel after each test, so that I can understand my performance at a glance.

- The panel shows WPM, accuracy, time taken and difficulty level.

## Credits

### Media

- Typewriter logo: [Simple old typewriter](https://publicdomainvectors.org/en/free-clipart/Simple-old-typewriter/71938.html) from Public Domain Vectors (public domain).

### Libraries and fonts

- [Bootstrap 5](https://getbootstrap.com/) for layout and components.
- [Font Awesome](https://fontawesome.com/) for the button and instruction icons.
- [Google Fonts](https://fonts.google.com/): [Alegreya](https://fonts.google.com/specimen/Alegreya) and [Nunito](https://fonts.google.com/specimen/Nunito).
