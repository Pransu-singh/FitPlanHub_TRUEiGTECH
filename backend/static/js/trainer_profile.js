document.addEventListener('DOMContentLoaded', async function() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    const nameEl = document.getElementById('trainerName');
    const plansEl = document.getElementById('trainerPlans');
    const followSection = document.getElementById('followSection');
    const token = localStorage.getItem('token');

    if (!id) {
        nameEl.innerText = 'Trainer not found';
        return;
    }

    try {
        const res = await fetch(`/trainers/${id}`);
        const data = await res.json();
        if (res.ok) {
            nameEl.innerText = data.name;
            plansEl.innerHTML = '';
            data.plans.forEach(p => {
                const card = document.createElement('div');
                card.className = 'plan-card';
                card.innerHTML = `\n                    <h3>${p.title}</h3>\n                    <p><strong>Price:</strong> $${p.price}</p>\n                    <button onclick="viewPlan(${p.id})" class="btn btn-secondary">View Details</button>\n                `;
                plansEl.appendChild(card);
            });

            // follow/unfollow with current state
            if (token) {
                followSection.innerHTML = '';
                const followBtn = document.createElement('button');
                followBtn.className = 'btn btn-primary';
                followBtn.innerText = 'Follow';
                followBtn.id = 'trainer-follow-btn';
                followSection.appendChild(followBtn);

                // check current followed state
                const fres = await fetch('/followed', { headers: { 'Authorization': `Bearer ${token}` } });
                const fdata = await fres.json();
                const isFollowed = fdata.some(f => f.trainer_id === parseInt(id));
                followBtn.innerText = isFollowed ? 'Following' : 'Follow';

                followBtn.onclick = async function() {
                    if (followBtn.innerText === 'Following') {
                        const res = await fetch(`/unfollow/${id}`, { method: 'POST', headers: { 'Authorization': `Bearer ${token}` } });
                        if (res.ok) { followBtn.innerText = 'Follow'; alert('Unfollowed'); }
                    } else {
                        const res = await fetch(`/follow/${id}`, { method: 'POST', headers: { 'Authorization': `Bearer ${token}` } });
                        if (res.ok) { followBtn.innerText = 'Following'; alert('Followed'); }
                    }
                };
            } else {
                followSection.innerHTML = '<a href="/login">Login to follow</a>';
            }
        } else {
            nameEl.innerText = data.msg || 'Trainer not found';
        }
    } catch (err) { console.error(err); }
});

function viewPlan(id) { window.location.href = `/plan?id=${id}`; }
