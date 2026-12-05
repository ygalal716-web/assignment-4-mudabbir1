const modal = document.getElementById('modal');
const form = document.getElementById('transactionForm');
const toast = document.getElementById('toast');

function notify(message) {
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2400);
}

function openModal(title = 'إضافة معاملة', type = 'expense') {
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('txType').value = type;
  modal.classList.add('open');
}

document.getElementById('closeModal').addEventListener('click', () => {
  modal.classList.remove('open');
});

modal.addEventListener('click', e => {
  if (e.target === modal) modal.classList.remove('open');
});

document.querySelectorAll('[data-action]').forEach(btn => {
  btn.addEventListener('click', () => {
    const action = btn.dataset.action;
    const names = {
      send: 'إرسال أموال',
      add: 'إضافة أموال',
      bill: 'دفع فاتورة',
      invest: 'استثمار'
    };
    openModal(names[action], action === 'add' ? 'income' : 'expense');
  });
});

form.addEventListener('submit', e => {
  e.preventDefault();

  const name = document.getElementById('txName').value.trim();
  const amount = Number(document.getElementById('txAmount').value);
  const income = document.getElementById('txType').value === 'income';

  if (!name || !amount) return;

  const row = document.createElement('tr');

  row.innerHTML = `
    <td>
      <span class="merchant shop">${income ? '＋' : '↘'}</span>
      <b>${escapeHTML(name)}</b>
      <small>${income ? 'إضافة دخل' : 'مصروف جديد'}</small>
    </td>
    <td>
      <span class="tag ${income ? 'income' : 'food-tag'}">
        ${income ? '↓ دخل' : 'مصروف'}
      </span>
    </td>
    <td>اليوم</td>
    <td><span class="status done">مكتمل</span></td>
    <td class="money ${income ? 'plus' : ''}">
      ${income ? '+' : '-'}${amount.toLocaleString('en-US')} جنية
    </td>
  `;

  document.getElementById('transactionsBody').prepend(row);

  form.reset();
  modal.classList.remove('open');
  notify('تمت إضافة المعاملة بنجاح');
});

function escapeHTML(value) {
  return value.replace(/[&<>"']/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[c]));
}

document.getElementById('menuBtn').addEventListener('click', () => {
  document.getElementById('sidebar').classList.toggle('open');
});

document.querySelectorAll('.side-nav a').forEach(a => {
  a.addEventListener('click', () => {
    document.querySelectorAll('.side-nav a').forEach(x => {
      x.classList.remove('active');
    });
    a.classList.add('active');
    document.getElementById('sidebar').classList.remove('open');
  });
});

document.getElementById('showActivities').addEventListener('click', () => {
  notify('تم عرض أحدث الأنشطة المسجلة');
});

document.getElementById('searchBtn').addEventListener('click', () => {
  const q = prompt('اكتب اسم المعاملة أو القسم الذي تبحث عنه');

  if (q) {
    const found = [...document.querySelectorAll('tbody tr')]
      .find(r => r.innerText.toLowerCase().includes(q.toLowerCase()));

    if (found) {
      found.scrollIntoView({ behavior: 'smooth', block: 'center' });
      found.style.background = '#fff8d9';
      setTimeout(() => found.style.background = '', 1800);
    } else {
      notify('لم يتم العثور على نتيجة');
    }
  }
});

const canvas = document.getElementById('incomeChart');

if (canvas && window.Chart) {
  new Chart(canvas, {
    type: 'bar',
    data: {
      labels: ['الأسبوع 4', 'الأسبوع 3', 'الأسبوع 2', 'الأسبوع 1'],
      datasets: [
        {
          label: 'المصروفات',
          data: [38, 32, 38, 35],
          backgroundColor: '#f33146',
          borderRadius: 5,
          barThickness: 25
        },
        {
          label: 'الدخل',
          data: [70, 66, 72, 68],
          backgroundColor: '#00b982',
          borderRadius: 5,
          barThickness: 25
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: c => `${c.dataset.label}: ${c.raw * 100} جنية`
          }
        }
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: {
            font: { family: 'Tajawal', size: 14 },
            color: '#687383'
          }
        },
        y: {
          display: false,
          grid: { display: false },
          beginAtZero: true
        }
      }
    }
  });
}