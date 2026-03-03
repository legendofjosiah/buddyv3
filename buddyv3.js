// buddyv3.js
(function(){
    if(window.BuddyV3Loaded) return;
    window.BuddyV3Loaded = true;

    // Main container
    var buddy = document.createElement('div');
    buddy.id = 'buddy-v3';
    buddy.style.position='fixed';
    buddy.style.left='100px';
    buddy.style.top='100px';
    buddy.style.width='60px';
    buddy.style.height='100px';
    buddy.style.zIndex='9999';
    buddy.style.cursor='default';
    document.body.appendChild(buddy);

    // Sleek gradient colors
    var bodyColor = '#888';
    var borderColor = '#555';
    var highlight = '#aaa';

    // Head
    var head = document.createElement('div');
    head.style.width='60px';
    head.style.height='25px';
    head.style.background='linear-gradient(to bottom, '+highlight+', '+bodyColor+')';
    head.style.borderTopLeftRadius='12px';
    head.style.borderTopRightRadius='12px';
    head.style.border='2px solid '+borderColor;
    buddy.appendChild(head);

    // Eyes
    for(var i=0;i<2;i++){
        var eye = document.createElement('div');
        eye.style.width='8px';
        eye.style.height='8px';
        eye.style.background='#222';
        eye.style.borderRadius='50%';
        eye.style.position='absolute';
        eye.style.top='8px';
        eye.style.left=i===0?'15px':'37px';
        head.appendChild(eye);
    }

    // Torso
    var torso = document.createElement('div');
    torso.style.width='60px';
    torso.style.height='50px';
    torso.style.background='linear-gradient(to bottom, '+highlight+', '+bodyColor+')';
    torso.style.border='2px solid '+borderColor;
    torso.style.borderTop='0';
    torso.style.borderBottomLeftRadius='8px';
    torso.style.borderBottomRightRadius='8px';
    buddy.appendChild(torso);

    // Arms
    var leftArm = document.createElement('div');
    leftArm.style.width='10px';
    leftArm.style.height='40px';
    leftArm.style.background='linear-gradient(to bottom, '+highlight+', '+bodyColor+')';
    leftArm.style.border='2px solid '+borderColor;
    leftArm.style.position='absolute';
    leftArm.style.left='-12px';
    leftArm.style.top='25px';
    buddy.appendChild(leftArm);

    var rightArm = document.createElement('div');
    rightArm.style.width='10px';
    rightArm.style.height='40px';
    rightArm.style.background='linear-gradient(to bottom, '+highlight+', '+bodyColor+')';
    rightArm.style.border='2px solid '+borderColor;
    rightArm.style.position='absolute';
    rightArm.style.left='62px';
    rightArm.style.top='25px';
    buddy.appendChild(rightArm);

    // Legs
    var leftLeg = document.createElement('div');
    leftLeg.style.width='12px';
    leftLeg.style.height='25px';
    leftLeg.style.background='linear-gradient(to bottom, '+highlight+', '+bodyColor+')';
    leftLeg.style.border='2px solid '+borderColor;
    leftLeg.style.position='absolute';
    leftLeg.style.left='8px';
    leftLeg.style.top='75px';
    buddy.appendChild(leftLeg);

    var rightLeg = document.createElement('div');
    rightLeg.style.width='12px';
    rightLeg.style.height='25px';
    rightLeg.style.background='linear-gradient(to bottom, '+highlight+', '+bodyColor+')';
    rightLeg.style.border='2px solid '+borderColor;
    rightLeg.style.position='absolute';
    rightLeg.style.left='40px';
    rightLeg.style.top='75px';
    buddy.appendChild(rightLeg);

    // Speech bubble
    var bubble = document.createElement('div');
    bubble.style.position='absolute';
    bubble.style.bottom='130px';
    bubble.style.left='0px';
    bubble.style.background='white';
    bubble.style.border='1px solid black';
    bubble.style.padding='3px 5px';
    bubble.style.borderRadius='5px';
    bubble.style.fontSize='12px';
    bubble.style.maxWidth='250px';
    bubble.style.wordWrap='break-word';
    bubble.innerText='Hello! I am Buddy!';
    buddy.appendChild(bubble);

    // Text input below him
    var inputBox = document.createElement('input');
    inputBox.type='text';
    inputBox.style.position='absolute';
    inputBox.style.bottom='-30px';
    inputBox.style.left='0px';
    inputBox.style.width='250px';
    inputBox.style.fontSize='12px';
    buddy.appendChild(inputBox);

    // AI memory
    var memory = [];

    // Smarter AI response
    function respondTo(input){
        input = input.trim();
        if(!input) return ["Say something!","Hmm...","I’m listening..."][Math.floor(Math.random()*3)];
        memory.push(input);
        input = input.toLowerCase();

        // Keyword-based
        if(input.includes("hello")||input.includes("hi")) return "Hello there! How are you?";
        if(input.includes("how are you")) return "I'm feeling fully charged and ready to assist!";
        if(input.includes("buddy")) return "Yes? I’m your assistant buddy!";
        if(input.includes("help")) return "I can chat, move around, and remember what you tell me!";

        // Memory echo
        if(memory.length>3) return "Earlier you said: '" + memory[Math.floor(Math.random()*memory.length)] + "'";

        // Random contextual chatter
        return ["Interesting...","Tell me more!","Hmm...","Processing your words..."][Math.floor(Math.random()*4)];
    }

    inputBox.addEventListener('keydown',function(e){
        if(e.key==='Enter'){
            bubble.innerText = respondTo(inputBox.value);
            inputBox.value='';
        }
    });

    // Autonomous movement
    var x=100, y=100;
    setInterval(function(){
        var dx=(Math.random()<0.5?-1:1)*5;
        var dy=(Math.random()<0.5?-1:1)*5;
        x=Math.min(window.innerWidth-60, Math.max(0, x+dx));
        y=Math.min(window.innerHeight-100, Math.max(0, y+dy));
        buddy.style.left = x+'px';
        buddy.style.top = y+'px';
    },500);

})();
