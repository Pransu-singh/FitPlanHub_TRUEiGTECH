document.addEventListener('DOMContentLoaded', function() {
	// Attach to login form if present
	const loginForm = document.getElementById('loginForm');
	if (loginForm) {
		loginForm.addEventListener('submit', async function(e) {
			e.preventDefault();
			const email = document.getElementById('email').value;
			const password = document.getElementById('password').value;
			try {
				const res = await fetch('/login', {
					method: 'POST',
					headers: { 'Content-Type': 'application/json' },
					body: JSON.stringify({ email, password })
				});
				const data = await res.json();
				if (res.ok) {
					localStorage.setItem('token', data.token);
					localStorage.setItem('role', data.role);
					if (data.role === 'TRAINER') window.location.href = '/trainer';
					else window.location.href = '/user';
				} else {
					document.getElementById('message').innerText = data.msg || 'Login failed';
				}
			} catch (err) {
				console.error(err);
			}
		});
	}

	// Attach to signup form if present
	const signupForm = document.getElementById('signupForm');
	if (signupForm) {
		signupForm.addEventListener('submit', async function(e) {
			e.preventDefault();
			const form = new FormData(signupForm);
			const payload = {
				name: form.get('name'),
				email: form.get('email'),
				password: form.get('password'),
				role: (form.get('role') || 'USER').toUpperCase()
			};
			try {
				const res = await fetch('/signup', {
					method: 'POST',
					headers: { 'Content-Type': 'application/json' },
					body: JSON.stringify(payload)
				});
				const data = await res.json();
				if (res.ok) {
					// Redirect to login after signup
					window.location.href = '/login';
				} else {
					document.getElementById('message').innerText = data.msg || 'Signup failed';
				}
			} catch (err) {
				console.error(err);
			}
		});
	}
});
