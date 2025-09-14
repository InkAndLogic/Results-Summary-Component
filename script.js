// Fetch data from data.json and dynamically create the summary list.
// Each item should display the icon, category name, and score out of 100.
// Apply CSS classes (reaction, memory, verbal, visual) and append to <ul id="summary-list">.

(async function init() {
	const listEl = document.getElementById('summary-list');
	const scoreEl = document.getElementById('result-score');
	if (!listEl) return;

	try {
		const res = await fetch('./data.json');
		if (!res.ok) throw new Error(`Failed to load data.json: ${res.status}`);
		const data = await res.json();

		// Build list items
		listEl.innerHTML = '';
		let total = 0;
		data.forEach((item) => {
			const { category, score, icon } = item;
			total += Number(score) || 0;
			const cls = String(category || '').toLowerCase();

			const li = document.createElement('li');
			li.className = `summary-item ${cls}`;
			li.innerHTML = `
				<div class="left">
					<img src="${icon}" alt="" aria-hidden="true" />
					<span class="label">${category}</span>
				</div>
				<div class="score"><strong>${score}</strong> / 100</div>
			`;
			listEl.appendChild(li);
		});

		// Average score to approximate the design's 76
		if (scoreEl && Array.isArray(data) && data.length) {
			const avg = Math.round(total / data.length);
			scoreEl.textContent = String(avg);
		}
	} catch (err) {
		console.error(err);
		// Fallback example items if fetch fails
		listEl.innerHTML = `
			<li class="summary-item reaction">
				<div class="left"><img src="./assets/images/icon-reaction.svg" alt="" /><span class="label">Reaction</span></div>
				<div class="score"><strong>80</strong> / 100</div>
			</li>
			<li class="summary-item memory">
				<div class="left"><img src="./assets/images/icon-memory.svg" alt="" /><span class="label">Memory</span></div>
				<div class="score"><strong>92</strong> / 100</div>
			</li>
			<li class="summary-item verbal">
				<div class="left"><img src="./assets/images/icon-verbal.svg" alt="" /><span class="label">Verbal</span></div>
				<div class="score"><strong>61</strong> / 100</div>
			</li>
			<li class="summary-item visual">
				<div class="left"><img src="./assets/images/icon-visual.svg" alt="" /><span class="label">Visual</span></div>
				<div class="score"><strong>72</strong> / 100</div>
			</li>`;
		if (scoreEl) scoreEl.textContent = '76';
	}
})();

