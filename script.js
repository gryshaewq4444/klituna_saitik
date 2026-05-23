document.addEventListener('DOMContentLoaded', () => {
  const quiz = document.querySelector('#quiz');
  const result = document.querySelector('#result');
  const totalQuestions = 8;

  quiz.addEventListener('submit', (event) => {
    event.preventDefault();

    let score = 0;
    let answered = 0;

    for (let i = 1; i <= totalQuestions; i++) {
      const selected = quiz.querySelector(`input[name="q${i}"]:checked`);
      if (selected) {
        answered++;
        score += Number(selected.value);
      }
    }

    if (answered < totalQuestions) {
      result.className = 'result warn';
      result.textContent = `Ви відповіли не на всі запитання: ${answered} з ${totalQuestions}. Заповніть тест повністю.`;
      return;
    }

    const percent = Math.round((score / totalQuestions) * 100);
    result.className = score >= 6 ? 'result good' : 'result warn';
    result.textContent = `Ваш результат: ${score} з ${totalQuestions} (${percent}%). ${score >= 6 ? 'Чудово! Матеріал засвоєно.' : 'Раджу ще раз повторити теоретичний матеріал.'}`;
  });

  quiz.addEventListener('reset', () => {
    result.className = 'result';
    result.textContent = '';
  });
});
