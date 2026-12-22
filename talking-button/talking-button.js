class TalkingButton extends HTMLElement {
    constructor() {
        super();
       this.attachShadow({ mode: 'open'});
       this.shadowRoot.innerHTML = `
       <style>
            :host {
            display:block;
            margin-top: 24px;
        }
        
        body {
            font-family: Arial, sans-serif;
            background-color: #f0f8ff;
            text-align: center;
            padding-top: 50px;
        }
        .talking-button {
            width: 60px;
            height: 60px;
            border: none;
            border-radius: 50%;
            background-color: #5b7ff3;
            color: white;
            font-size: 24px;
            cursor: pointer;
            transition: 0.3s;
        }

        .talking-button:hover {
            background-color: #3d63db;
            transform: scale(1.1);
        }
        .dialog-box {
            display: none;
            margin: 20px auto;
            padding: 16px;
            background-color: white;
            border-radius: 12px;
            box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2);
            max-width: 300px;
        }
        .dialog-box button {
            display: block;
            width: 100%;
            margin: 10px 0;
            padding: 10px;
            border: none;
            border-radius: 8px;
            background-color: #5b7ff3;
            color: white;
            cursor: pointer;
        }

        .dialog-box button:hover {
            background-color: #3d63db;
        }
        #response {
            margin-top: 15px;
            font-weight: bold;
            color: #333;
        }
        </style>
           <button class="talking-button" onclick="openDialog()">💬</button>

            <div class="dialog-box" id="dialog-box">
                <p><strong>Need some help?</strong></p>

                <button class="option" data-answer="Hi! My name is Saika Augustin. I'm here to answer your questions">Option 1</button>
                <button class="option" data-answer="What kind of information do you need? I can help look up to it">Option 2</button>
                <button class="option" data-answer="Thanks for stopping by! Have a great day">Option 3</button>

                <p id="response">Choose an option.</p>
            </div>
       ` ;
       this.button = this.shadowRoot.querySelector('.talking-button');
       this.dialog = this.shadowRoot.getElementById('dialog-box');
       this.response = this.shadowRoot.getElementById('response');
       this.options = this.shadowRoot.querySelectorAll('.option');

       this.button.addEventListener('click', () => this.toggleDialog());
       this.options.forEach((option) => {
        option.addEventListener('click', () => this.setResponse(option.dataset.answer));
       });
    }

    toggleDialog() {
        this.dialog.style.display = this.dialog.style.display === 'block' ? 'none' : 'block';
    }
        setResponse(text) {
            this.response.textContent = text;
        }
    }

    customElements.define('talking-button', TalkingButton);