
  // ── Show passport field when "وافد" selected
  document.querySelectorAll('input[name="study_type"]').forEach(r => {
    r.addEventListener('change', () => {
      const pf = document.getElementById('passport-field');
      if (r.value === 'وافد' && r.checked) {
        pf.classList.add('visible');
      } else {
        pf.classList.remove('visible');
      }
    });
  });

  // ── Show employer section
  document.getElementById('emp-yes').addEventListener('change', () => {
    document.getElementById('employer-section').classList.add('visible');
  });
  document.getElementById('emp-no').addEventListener('change', () => {
    document.getElementById('employer-section').classList.remove('visible');
  });

  // ── Show Master's section for PhD
  document.getElementById('stage').addEventListener('change', function() {
    const ms = document.getElementById('master-section');
    ms.style.display = this.value === 'phd' ? 'block' : 'none';

    // Make master fields required for PhD
    ['msc-univ','msc-fac','msc-dept','msc-year','msc-grade'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.required = this.value === 'phd';
    });
  });

  // ── Validation
  function validateForm() {
    const errors = [];

    const checks = [
      { id: 'fullname',       errId: 'err-fullname', test: v => v.trim().split(/\s+/).length >= 3, msg: 'الاسم الرباعي مطلوب (3 كلمات على الأقل)' },
      { id: 'phone',          errId: 'err-phone',    test: v => /^\d{11}$/.test(v),               msg: 'رقم الهاتف يجب أن يكون 11 رقماً' },
      { id: 'email',          errId: 'err-email',    test: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), msg: 'البريد الإلكتروني غير صحيح' },
      { id: 'natid',          errId: 'err-natid',    test: v => /^\d{14}$/.test(v),               msg: 'الرقم القومي يجب أن يكون 14 رقماً' },
    ];

    checks.forEach(c => {
      const el = document.getElementById(c.id);
      const errEl = document.getElementById(c.errId);
      if (el && !c.test(el.value)) {
        el.classList.add('error');
        if (errEl) errEl.style.display = 'block';
        errors.push(c.msg);
      } else if (el) {
        el.classList.remove('error');
        if (errEl) errEl.style.display = 'none';
      }
    });

    if (!document.getElementById('stage').value) errors.push('يرجى اختيار المرحلة الدراسية');
    if (!document.getElementById('dept').value) errors.push('يرجى اختيار القسم العلمي');
    if (!document.querySelector('input[name="study_type"]:checked')) {
      document.getElementById('err-study_type').style.display = 'block';
      errors.push('يرجى اختيار نوع الدراسة');
    } else {
      document.getElementById('err-study_type').style.display = 'none';
    }

    if (!document.getElementById('specialization').value.trim()) errors.push('يرجى كتابة التخصص الدقيق');
  if (document.getElementById('passport-field').classList.contains('visible') && !document.getElementById('passport').value.trim()) errors.push('يرجى إدخال رقم جواز السفر');
  const uncheckedDecl = document.querySelectorAll('.decl:not(:checked)');
    if (uncheckedDecl.length > 0) errors.push(`يوجد ${uncheckedDecl.length} إقرار(ات) لم يتم الموافقة عليها`);

    if (!document.getElementById('legal-agree').checked) errors.push('يجب الموافقة على الإقرار القانوني');

    const summary = document.getElementById('val-summary');
    const success = document.getElementById('success-msg');

    if (errors.length > 0) {
      summary.innerHTML = '<strong>'+tE('يرجى تصحيح الأخطاء التالية:')+'</strong><ul style="margin-top:8px;padding-right:20px;">' +
        errors.map(e => `<li>${tE(e)}</li>`).join('') + '</ul>';
      summary.style.display = 'block';
      success.style.display = 'none';
      summary.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return false;
    } else {
      summary.style.display = 'none';
      success.style.display = 'block';
      success.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return true;
    }
  }

  function validateAndPrint() {
    if (validateForm()) {
      setTimeout(() => window.print(), 300);
    }
  }

  function resetForm() {
    if (confirm((typeof LANG!=='undefined'&&LANG==='en')?'Reset the form and delete all data?':'هل تريد إعادة تعيين النموذج وحذف جميع البيانات؟')) {
      document.querySelectorAll('input:not([type="radio"]):not([type="checkbox"]), select, textarea').forEach(el => el.value = '');
      document.querySelectorAll('input[type="radio"], input[type="checkbox"]').forEach(el => el.checked = false);
      document.querySelectorAll('[contenteditable]').forEach(el => el.textContent = '');
      document.getElementById('employer-section').classList.remove('visible');
      document.getElementById('passport-field').classList.remove('visible');
      document.getElementById('master-section').style.display = 'none';
      document.getElementById('val-summary').style.display = 'none';
      document.getElementById('success-msg').style.display = 'none';
    }
  }

  // Set today's date
  


function setDate(){var d=new Date(),p=function(n){return String(n).padStart(2,'0')};document.getElementById('sig-date').value=d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate())}
setDate();
var _reset=resetForm;resetForm=function(){_reset();setDate()};

var dm=document.getElementById('dmodal');
function openDecl(){dm.hidden=false;document.body.style.overflow='hidden';dm.scrollTop=0;document.getElementById('dclose').focus()}
function closeDecl(){dm.hidden=true;document.body.style.overflow='';document.getElementById('open-decl').focus()}
document.querySelectorAll('.open-decl').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();openDecl()})});
document.getElementById('dclose').addEventListener('click',closeDecl);
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!dm.hidden)closeDecl()});

(function(){if(/[?&]open=1/.test(location.search))openDecl()})();
