// Faq Data


const data = [
    {
        q: 'Do You Accept All Major Credit Cards?',
        a: 'Yes! We accept all major credit cards including Visa, MasterCard, and American Express'
    },
    {
        q: 'Do You Support Local Farmers?',
        a: 'We love a support local farmers and use locally sourced ingredients whenever possible.'
    },
    {
        q: 'Do You Organic Ingredients?',
        a: 'Absolutely! We use organic ingredients to ensure freshness and quality.'
    }
];

// Create main container

const faq = document.createElement('div');
faq.className = 'faq';

// Add heading

const title = document.createElement('h1');
title.textContent = 'General Questions';
faq.appendChild(title);

// Loop to create Faq items

data.forEach(item => {
    const box = document.createElement('div');
    box.className = 'box';

    const question = document.createElement('div');
    question.className = 'question';
    question.innerHTML = `${item.q} <span class="icon">+</span>`;

    const answer = document.createElement('div');
    answer.className = 'answer';
    answer.innerHTML = item.a;

    box.appendChild(question);
    box.appendChild(answer);
    faq.appendChild(box);
});

// Add to page
document.body.appendChild(faq);

// Add click functionality
document.querySelectorAll('.question').forEach(btn => {
    btn.addEventListener('click', () => {
        btn.parentElement.classList.toggle('active');
    });
});





