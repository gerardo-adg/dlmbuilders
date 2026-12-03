const quiz = document.querySelector('#quiz');
const steps = Array.from(quiz.querySelectorAll('fieldset'));
const back = document.querySelector('#back');
const next = document.querySelector('#next');
const notice = document.querySelector('#notice');
let current = 0;

function showStep(index) {
  current = index;
  steps.forEach((step, position) => {
    step.hidden = step.disabled = position !== index;
  });
  back.hidden = index === 0;
  next.textContent = index === steps.length - 1 ? 'Open email to send request' : 'Continue';
  document.querySelector('#progress').textContent = 'Step ' + (index + 1) + ' of ' + steps.length;
  notice.textContent = '';
}

back.addEventListener('click', () => {
  showStep(current - 1);
  steps[current].querySelector('legend').focus();
});

quiz.addEventListener('submit', event => {
  event.preventDefault();
  if (current < steps.length - 1) {
    showStep(current + 1);
    steps[current].querySelector('legend').focus();
    return;
  }
  steps.forEach(step => { step.disabled = false; });
  const answers = Array.from(new FormData(quiz), ([key, value]) => key + ': ' + value);
  showStep(current);
  const body = encodeURIComponent(answers.join('\n'));
  notice.textContent = 'Send the draft from your email app to finish. If it didn’t open, call Joel at (650) 504-2242.';
  window.location.href = 'mailto:joel@dlm-builders.com?subject=Project%20consultation&body=' + body;
});

showStep(0);
