<!DOCTYPE html>
<html lang="hi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>PaisaPay - Login</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; font-family: 'Segoe UI', Arial, sans-serif; }
    body {
      background: linear-gradient(135deg, #e3f2fd, #f4f6fa);
      display: flex; justify-content: center; align-items: center;
      min-height: 100vh; padding: 15px;
    }
    .card {
      background: white; padding: 30px 25px; border-radius: 22px;
      box-shadow: 0 6px 25px rgba(0,0,0,0.08);
      width: 100%; max-width: 370px; text-align: center;
    }
    .logo {
      font-size: 50px; margin-bottom: 5px;
    }
    h1 { color: #1e88e5; font-size: 26px; margin-bottom: 5px; }
    p.sub { color: #666; font-size: 14px; margin-bottom: 25px; }

    .google-btn {
      width: 100%; padding: 14px; background: white;
      border: 1.5px solid #dadce0; border-radius: 12px;
      display: flex; align-items: center; justify-content: center; gap: 10px;
      font-size: 15px; font-weight: 600; color: #333;
      cursor: pointer; transition: all 0.2s;
      box-shadow: 0 2px 6px rgba(0,0,0,0.04);
    }
    .google-btn:hover { background: #f8f9fa; }
    .google-btn:disabled { opacity: 0.6; cursor: not-allowed; }
    .google-btn img { width: 20px; height: 20px; }

    #msg { margin-top: 15px; font-size: 13px; min-height: 18px; }
    .green { color: #28a745; }
    .red { color: #dc3545; }

    .note {
      margin-top: 20px; font-size: 11px; color: #999;
      line-height: 1.5;
    }
  </style>
</head>
<body>

  <div class="card">
    <div class="logo">💰</div>
    <h1>PaisaPay</h1>
    <p class="sub">Earn karo, Withdraw karo!</p>

    <button class="google-btn" id="googleBtn">
      <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" />
      Continue with Google
    </button>

    <p id="msg"></p>

    <p class="note">
      Login karke aap hamari Terms & Privacy Policy se sehmat hote hain.
    </p>
  </div>

  <script type="module">
    import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
    import {
      getAuth, GoogleAuthProvider,
      signInWithRedirect, getRedirectResult,
      onAuthStateChanged
    } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

    const firebaseConfig = {
      apiKey: "AIzaSyC6421R1kr0jYwUJFbjB2YzIerlJw_cdLc",
      authDomain: "reelhub-24616.firebaseapp.com",
      projectId: "reelhub-24616",
      storageBucket: "reelhub-24616.appspot.com",
      messagingSenderId: "397521504045",
      appId: "1:397521504045:web:bf6d3652a7375fd632b5a4"
    };

    const app = initializeApp(firebaseConfig);
    const auth = getAuth(app);
    const provider = new GoogleAuthProvider();

    const googleBtn = document.getElementById("googleBtn");
    const msg = document.getElementById("msg");

    // ✅ Google button click → Redirect login
    googleBtn.addEventListener("click", async () => {
      msg.className = "";
      msg.textContent = "⏳ Google par le ja rahe hain...";
      googleBtn.disabled = true;

      try {
        await signInWithRedirect(auth, provider);
      } catch (err) {
        msg.className = "red";
        msg.textContent = "Error: " + err.message;
        googleBtn.disabled = false;
      }
    });

    // ✅ Google se wapas aane par result check
    getRedirectResult(auth).then((result) => {
      if (result && result.user) {
        console.log("Redirect login success:", result.user.email);
      }
    }).catch((err) => {
      msg.className = "red";
      msg.textContent = "Redirect Error: " + err.message;
    });

    // ✅ Auth state → Agar login hai to seedha home.html par bhejo
    onAuthStateChanged(auth, (user) => {
      if (user) {
        // User info localStorage mein save karein
        const userData = {
          uid: user.uid,
          name: user.displayName || user.email?.split("@")[0] || "User",
          email: user.email || "",
          photo: user.photoURL || ""
        };
        localStorage.setItem("paisapay_user", JSON.stringify(userData));

        msg.className = "green";
        msg.textContent = "✅ Login successful! Redirect ho rahe hain...";

        // Home page par redirect
        setTimeout(() => {
          window.location.replace("home.html");
        }, 600);
      }
    });
  </script>
</body>
</html>