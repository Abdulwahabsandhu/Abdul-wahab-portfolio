// Basic interactivity: mobile nav toggle, project filtering, contact form basic validation
document.addEventListener('DOMContentLoaded', function () {
	// Year in footer(s)
	const year = new Date().getFullYear();
	document.querySelectorAll('#year, #year-projects, #year-services, #year-contact').forEach(el=>{ if(el) el.textContent = year });

	// Mobile nav
	const navToggle = document.getElementById('nav-toggle');
	const siteNav = document.getElementById('site-nav');
	if(navToggle && siteNav){
		navToggle.addEventListener('click', ()=>{
			siteNav.classList.toggle('open');
			navToggle.setAttribute('aria-expanded', siteNav.classList.contains('open'))
		})
	}

	// Project filters
	const filterBtns = document.querySelectorAll('.project-filters button');
	const projectsList = document.getElementById('projects-list');
	if(filterBtns && projectsList){
		filterBtns.forEach(btn=>btn.addEventListener('click', ()=>{
			filterBtns.forEach(b=>b.classList.remove('active'));
			btn.classList.add('active');
			const f = btn.getAttribute('data-filter');
			Array.from(projectsList.children).forEach(card=>{
				if(f==='all' || card.dataset.category===f) card.style.display='block'; else card.style.display='none';
			})
		}))
	}

	// Contact form validation + fake submit
	const form = document.getElementById('contact-form');
	if(form){
		form.addEventListener('submit', function(e){
			e.preventDefault();
			const name = document.getElementById('name');
			const email = document.getElementById('email');
			const message = document.getElementById('message');
			const status = document.getElementById('form-status');
			if(!name.value.trim()||!email.value.trim()||!message.value.trim()){
				status.textContent = 'Please fill in all fields.';return;
			}
			// Simple email check
			if(!/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(email.value)){
				status.textContent = 'Please enter a valid email.';return;
			}
			status.textContent = 'Sending…';
			// Simulate async send
			setTimeout(()=>{
				status.textContent = 'Thanks — your message has been sent.';
				form.reset();
			},900);
		})
	}
});

