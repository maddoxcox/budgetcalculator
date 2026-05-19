(function () {
  const incomeInput = document.getElementById('income');
  const calculateBtn = document.getElementById('calculate-btn');
  const resetBtn = document.getElementById('reset-btn');
  const resultsSection = document.getElementById('results');
  const needsAmount = document.getElementById('needs-amount');
  const wantsAmount = document.getElementById('wants-amount');
  const savingsAmount = document.getElementById('savings-amount');

  function formatMoney(value) {
    return '$' + value.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }

  function calculate() {
    const amount = parseFloat(incomeInput.value);
    if (isNaN(amount) || amount <= 0) {
      return;
    }

    needsAmount.textContent = formatMoney(amount * 0.5);
    wantsAmount.textContent = formatMoney(amount * 0.3);
    savingsAmount.textContent = formatMoney(amount * 0.2);
    resultsSection.classList.remove('hidden');
  }

  function reset() {
    incomeInput.value = '';
    resultsSection.classList.add('hidden');
    incomeInput.focus();
  }

  calculateBtn.addEventListener('click', calculate);
  resetBtn.addEventListener('click', reset);
  incomeInput.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
      calculate();
    }
  });
})();
