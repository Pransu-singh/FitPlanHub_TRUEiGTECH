document.addEventListener('DOMContentLoaded', () => {
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role');

    if (!token || role !== 'user') {
        window.location.href = '/login';
        return;
    }

    loadStatus();
    loadFeed();
    loadAllPlans();

    document.getElementById('logout')?.addEventListener('click', logout);
    document.getElementById('dashboardLink')?.addEventListener('click', () => {
        window.location.href = '/user';
    });
});

/* ================= FEED ================= */

async function loadFeed() {
    try {
        const token = localStorage.getItem('token');
        const res = await fetch('/feed', {
            headers: { Authorization: `Bearer ${token}` }
        });

        const items = await res.json();
        const feed = document.getElementById('feed');
        feed.innerHTML = '';

        items.forEach(p => {
            const el = document.createElement('div');
            el.className = 'plan-card';
            el.innerHTML = `
                <h3>${p.title}</h3>
                <p><strong>Trainer:</strong>
                    <a href="/trainer_profile?id=${p.trainer_id}">
                        ${p.trainer_name}
                    </a>
                </p>
                <p><strong>Price:</strong> $${p.price}</p>
                ${p.subscribed ? '<em>Purchased</em>' : ''}
                <div style="display:flex;gap:8px">
                    <button onclick="viewPlan(${p.id})" class="btn btn-secondary">View Details</button>
                    <button id="follow-btn-${p.trainer_id}"
                            onclick="toggleFollow(${p.trainer_id})"
                            class="btn btn-primary">
                        Follow
                    </button>
                </div>
            `;
            feed.appendChild(el);
        });

        markFollowButtons();
    } catch (err) {
        console.error('Error loading feed:', err);
    }
}

/* ================= ALL PLANS ================= */

async function loadAllPlans() {
    try {
        const res = await fetch('/plans');
        const plans = await res.json();

        const container = document.getElementById('allPlans');
        container.innerHTML = '';

        plans.forEach(plan => {
            container.appendChild(createPlanCard(plan));
        });
    } catch (err) {
        console.error('Error loading plans:', err);
    }
}

function createPlanCard(plan) {
    const card = document.createElement('div');
    card.className = 'plan-card';
    card.innerHTML = `
        <h3>${plan.title}</h3>
        <p><strong>Trainer:</strong> ${plan.trainer_name || 'Unknown'}</p>
        <p><strong>Price:</strong> $${plan.price}</p>
        <button onclick="viewPlan(${plan.id})" class="btn btn-secondary">View Details</button>
    `;
    return card;
}

/* ================= FOLLOW ================= */

async function toggleFollow(trainerId) {
    const token = localStorage.getItem('token');
    if (!token) return;

    try {
        const res = await fetch('/followed', {
            headers: { Authorization: `Bearer ${token}` }
        });

        const followed = await res.json();
        const isFollowed = followed.some(f => f.trainer_id === trainerId);

        const url = isFollowed ? `/unfollow/${trainerId}` : `/follow/${trainerId}`;
        const actionRes = await fetch(url, {
            method: 'POST',
            headers: { Authorization: `Bearer ${token}` }
        });

        if (actionRes.ok) {
            alert(isFollowed ? 'Unfollowed' : 'Followed');
            markFollowButtons();
        }
    } catch (err) {
        console.error(err);
    }
}

async function markFollowButtons() {
    const token = localStorage.getItem('token');
    if (!token) return;

    const res = await fetch('/followed', {
        headers: { Authorization: `Bearer ${token}` }
    });

    const followed = await res.json();
    followed.forEach(f => {
        const btn = document.getElementById(`follow-btn-${f.trainer_id}`);
        if (btn) btn.innerText = 'Following';
    });
}

/* ================= STATUS ================= */

async function loadStatus() {
    const token = localStorage.getItem('token');
    const statusEl = document.getElementById('userStatus');
    if (!token || !statusEl) return;

    try {
        const res = await fetch('/subscriptions', {
            headers: { Authorization: `Bearer ${token}` }
        });
        const subs = await res.json();
        statusEl.innerHTML = `
            <div class="user-banner">
                You have <strong>${subs.length}</strong> active subscription(s)
            </div>`;
    } catch (err) {
        console.error(err);
    }
}

/* ================= UTIL ================= */

function viewPlan(planId) {
    window.location.href = `/plan?id=${planId}`;
}

function logout() {
    localStorage.clear();
    window.location.href = '/';
}
