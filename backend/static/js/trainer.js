document.addEventListener('DOMContentLoaded', function() {
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role');

    if (!token || role !== 'TRAINER') {
        window.location.href = '/login';
        return;
    }

    loadMyPlans();

    document.getElementById('logout')?.addEventListener('click', logout);
    document.getElementById('createPlanForm')?.addEventListener('submit', createPlan);

    async function loadMyPlans() {
        try {
            const response = await fetch('/plans/my', {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            const plans = await response.json();

            const plansContainer = document.getElementById('myPlans');
            plansContainer.innerHTML = '';

            plans.forEach(plan => {
                const planCard = createPlanCard(plan);
                plansContainer.appendChild(planCard);
            });
        } catch (error) {
            console.error('Error loading plans:', error);
        }
    }

    async function createPlan(e) {
        e.preventDefault();

        const formData = new FormData(e.target);
        const planData = {
            title: formData.get('title'),
            description: formData.get('description'),
            price: parseFloat(formData.get('price')),
            duration: parseInt(formData.get('duration'))
        };

        try {
            const response = await fetch('/plans', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(planData)
            });

            const data = await response.json().catch(()=>({}));
            if (response.ok) {
                alert(data.msg || 'Plan created successfully!');
                e.target.reset();
                loadMyPlans();
            } else {
                alert(data.msg || 'Error creating plan');
            }
        } catch (error) {
            console.error('Error creating plan:', error);
        }
    }

    function createPlanCard(plan) {
        const card = document.createElement('div');
        card.className = 'plan-card';

        card.innerHTML = `
            <h3>${plan.title}</h3>
            <p>${plan.description}</p>
            <p><strong>Price:</strong> $${plan.price}</p>
            <p><strong>Duration:</strong> ${plan.duration} days</p>
            <button onclick="editPlan(${plan.id})" class="btn btn-secondary">Edit</button>
            <button onclick="deletePlan(${plan.id})" class="btn btn-danger">Delete</button>
        `;

        return card;
    }

    function logout() {
        localStorage.removeItem('token');
        localStorage.removeItem('role');
        window.location.href = '/';
    }
});

async function editPlan(planId) {
    const token = localStorage.getItem('token');
    const title = prompt('New title');
    if (!title) return;
    const description = prompt('New description');
    const price = prompt('New price');
    const duration = prompt('New duration (days)');
    try {
        const res = await fetch(`/plans/${planId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
            body: JSON.stringify({ title, description, price: parseFloat(price), duration: parseInt(duration) })
        });
        if (res.ok) { alert('Plan updated'); location.reload(); }
        else { alert('Update failed'); }
    } catch (err) { console.error(err); }
}

async function deletePlan(planId) {
    if (confirm('Are you sure you want to delete this plan?')) {
        const token = localStorage.getItem('token');
        try {
            const response = await fetch(`/plans/${planId}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` }
            });

            if (response.ok) {
                alert('Plan deleted successfully!');
                location.reload();
            } else {
                alert('Error deleting plan');
            }
        } catch (error) {
            console.error('Error deleting plan:', error);
        }
    }
}
