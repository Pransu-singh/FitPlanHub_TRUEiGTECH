document.addEventListener('DOMContentLoaded', function() {
    loadPlans();

    async function loadPlans() {
        try {
            const response = await fetch('/plans');
            const plans = await response.json();

            const plansContainer = document.getElementById('plansContainer');
            plansContainer.innerHTML = '';

            plans.forEach(plan => {
                const planCard = createPlanCard(plan);
                plansContainer.appendChild(planCard);
            });
        } catch (error) {
            console.error('Error loading plans:', error);
        }
    }

    function createPlanCard(plan) {
        const card = document.createElement('div');
        card.className = 'plan-card';

        card.innerHTML = `
            <h3>${plan.title}</h3>
            <p><strong>Trainer:</strong> <a href="/trainer_profile?id=${plan.trainer_id}">${plan.trainer_name}</a></p>
            <p><strong>Price:</strong> $${plan.price}</p>
            <button onclick="viewPlan(${plan.id})" class="btn btn-secondary">View Details</button>
        `;

        return card;
    }
});

function viewPlan(planId) {
    window.location.href = `/plan?id=${planId}`;
}
