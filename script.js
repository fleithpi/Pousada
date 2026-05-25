    function openTab(tab) {
      document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
      document.querySelectorAll('.nav-btn').forEach(b => { b.classList.remove('active'); b.removeAttribute('aria-selected'); });
      document.getElementById('sec-' + tab).classList.add('active');
      const btn = document.getElementById('btn-' + tab);
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      window.scrollTo({ top: document.querySelector('.nav-wrap').offsetTop - 10, behavior: 'smooth' });
    }

    function enviarWhatsApp() {
      const nome     = document.getElementById('f-nome').value.trim() || 'Visitante';
      const tel      = document.getElementById('f-tel').value.trim();
      const checkin  = document.getElementById('f-checkin').value;
      const checkout = document.getElementById('f-checkout').value;
      const pessoas  = document.getElementById('f-pessoas').value;
      const suite    = document.getElementById('f-suite').value;
      const obs      = document.getElementById('f-obs').value.trim();

      const fmt = d => {
        if (!d) return 'a definir';
        const [y, m, dd] = d.split('-');
        return dd + '/' + m + '/' + y;
      };

      let msg = `Olá! Gostaria de fazer uma reserva na Pousada Maré Alta 🌊\n\n`;
      msg += `*Nome:* ${nome}\n`;
      if (tel) msg += `*Contato:* ${tel}\n`;
      msg += `*Check-in:* ${fmt(checkin)}\n`;
      msg += `*Check-out:* ${fmt(checkout)}\n`;
      msg += `*Hóspedes:* ${pessoas}\n`;
      msg += `*Suíte:* ${suite}\n`;
      if (obs) msg += `*Obs:* ${obs}\n`;
      msg += `\nAguardo o retorno. Obrigado!`;

      // ⬇️ Substitua pelo número real da pousada (código do país + DDD + número, sem espaços ou símbolos)
      const numero = '5548999990000';
      window.open('https://wa.me/' + numero + '?text=' + encodeURIComponent(msg), '_blank');
    }
