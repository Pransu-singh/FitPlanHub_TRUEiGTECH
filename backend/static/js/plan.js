
document.addEventListener('DOMContentLoaded', function() {
	const params = new URLSearchParams(window.location.search);
	const id = params.get('id');
	const token = localStorage.getItem('token');

	const detailsEl = document.getElementById('planDetails');
	const subSection = document.getElementById('subscriptionSection');

	if (!id) {
		detailsEl.innerText = 'No plan selected';
		return;
	}

	async function load() {
		try {
			const headers = {};
			if (token) headers['Authorization'] = `Bearer ${token}`;
			const res = await fetch(`/plans/${id}`, { headers });
			const plan = await res.json();
			detailsEl.innerHTML = '';

			const card = document.createElement('div');
			card.className = 'plan-card';
			let html = `<h3>${plan.title}</h3>`;
			html += `<p><strong>Trainer:</strong> ${plan.trainer_name || 'Unknown'}</p>`;
			html += `<p><strong>Price:</strong> $${plan.price}</p>`;
			if (plan.description) html += `<p>${plan.description}</p>`;
			if (plan.duration) html += `<p><strong>Duration:</strong> ${plan.duration} days</p>`;
			card.innerHTML = html;
			detailsEl.appendChild(card);

			// subscription section
			subSection.innerHTML = '';
			if (token && plan.description) {
				// already has full access
				const msg = document.createElement('div');
				msg.innerText = 'You have access to this plan.';
				subSection.appendChild(msg);
			} else if (token) {
				const btn = document.createElement('button');
				btn.className = 'btn';
				btn.innerText = 'Subscribe (simulate)';
				btn.onclick = async function() {
					const res = await fetch(`/subscribe/${id}`, {
						method: 'POST',
						headers: { 'Authorization': `Bearer ${token}` }
					});
					if (res.ok) {
						alert('Subscribed — reload to see full details');
						load();
					} else {
						alert('Subscription failed');
					}
				};
				subSection.appendChild(btn);
			} else {
				const link = document.createElement('a');
				link.href = '/login';
				link.innerText = 'Login to subscribe';
				subSection.appendChild(link);
			}
		} catch (err) {
			console.error(err);
		}
	}

	load();

	document.getElementById('logout')?.addEventListener('click', function() {
		localStorage.removeItem('token');
		localStorage.removeItem('role');
		window.location.href = '/';
	});
});
