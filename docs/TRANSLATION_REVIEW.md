# Translation review

**Status: needs human check.** Claude, an AI, wrote all Tamil, Hindi and Malayalam texts. No person has read them yet.
1187 rows are still waiting.

## How to check

1. Ask someone who reads Tamil well to read the Tamil part. Do the same for Hindi and Malayalam. A teacher or a grandparent is ideal.
2. For each row, ask: Is the meaning the same as the English? Would a person with little schooling understand it? Are all numbers the same?
3. If it is fine, change "needs human check" to "OK" and add your initials, for example "OK, RK".
4. If it is not fine, write the better words in the Status column. Then change them in `src/i18n/ta.json` (Tamil), `hi.json` (Hindi) or `ml.json` (Malayalam) and run `npm.cmd run review`.

Check "Scheme facts" first. A small mistake there could send a family the wrong way.

Words in curly brackets, such as `{date}` or `{scheme}`, are filled in by the app. Keep them exactly as they are.

## Please look at these first

- **Income words.** Tamil "ஆண்டு வருமானம்", Hindi "साल भर की कमाई" and Malayalam "വാർഷിക വരുമാനം" must mean the income of the whole family in one year.
- **PM-KISAN land rule.** It must be clear that the land record has to be in the person's own name, and that tenant farmers do not qualify.
- **PM-JAY.** It must be clear that low income alone is not enough below age 70.
- **Group names.** OBC, EBC and DNT are written as "சீர்மரபினர்", "विमुक्त जनजातियाँ" and "വിമുക്ത ഗോത്രങ്ങൾ" (for DNT). Please check that these are the respectful official words.
- **Names we wrote by sound:** Jan Shikshan Sansthan and Krishi Vigyan Kendra in Tamil and Malayalam, and Avadi in Hindi (आवडी) and Malayalam (ആവടി).
- **Install steps.** The button names are in English. A phone set to Tamil, Hindi or Malayalam may show them in that language.

## Tamil

### Tamil: On every screen

| English | Tamil | Status |
|---|---|---|
| Student project | மாணவர் செயல்திட்டம் | needs human check |
| This is a student project. It gives suggestions, not decisions. The official portal or a local officer confirms eligibility. | இது ஒரு மாணவர் செயல்திட்டம். இது பரிந்துரைகளை மட்டுமே தருகிறது, முடிவுகளை அல்ல. அதிகாரப்பூர்வ இணையதளம் அல்லது உள்ளூர் அதிகாரிதான் தகுதியை உறுதி செய்ய முடியும். | needs human check |
| Not a government website. | இது அரசு இணையதளம் அல்ல. | needs human check |
| Skip to main content | முக்கியப் பகுதிக்குச் செல் | needs human check |
| opens in your browser | உலாவியில் திறக்கும் | needs human check |
| Last verified: {date} | கடைசியாகச் சரிபார்த்த நாள்: {date} | needs human check |
| Not yet verified | இன்னும் சரிபார்க்கப்படவில்லை | needs human check |
| Ready to use without internet. | இணையம் இல்லாமலும் பயன்படுத்தத் தயார். | needs human check |
| Scheme Helper is opening … | Scheme Helper திறக்கிறது … | needs human check |
| Nothing happens? Check your internet connection. Then tap “Try again”. | எதுவும் நடக்கவில்லையா? உங்கள் இணைய இணைப்பைச் சரிபார்க்கவும். பிறகு “மீண்டும் முயற்சி செய்” என்பதைத் தொடவும். | needs human check |
| Try again | மீண்டும் முயற்சி செய் | needs human check |
| and | மற்றும் | needs human check |
| January | ஜனவரி | needs human check |
| February | பிப்ரவரி | needs human check |
| March | மார்ச் | needs human check |
| April | ஏப்ரல் | needs human check |
| May | மே | needs human check |
| June | ஜூன் | needs human check |
| July | ஜூலை | needs human check |
| August | ஆகஸ்ட் | needs human check |
| September | செப்டம்பர் | needs human check |
| October | அக்டோபர் | needs human check |
| November | நவம்பர் | needs human check |
| December | டிசம்பர் | needs human check |

### Tamil: Links and menus

| English | Tamil | Status |
|---|---|---|
| More pages | மேலும் பக்கங்கள் | needs human check |
| Language | மொழி | needs human check |
| Home | முகப்பு | needs human check |
| How it works | இது எப்படி வேலை செய்கிறது | needs human check |
| Get help | உதவி பெற | needs human check |
| About | எங்களைப் பற்றி | needs human check |
| Back | பின்செல் | needs human check |
| Back to my results | என் பரிந்துரைகளுக்குத் திரும்பு | needs human check |
| Start | தொடங்கு | needs human check |

### Tamil: Delete button

| English | Tamil | Status |
|---|---|---|
| Delete my answers | பதில்களை அழி | needs human check |
| Your answers, ticks and feedback are deleted. Nothing is saved on this device. | உங்கள் பதில்கள், டிக் குறிகள், கருத்து எல்லாம் அழிக்கப்பட்டன. இந்தச் சாதனத்தில் எதுவும் சேமிக்கப்படவில்லை. | needs human check |

### Tamil: Welcome screen

| English | Tamil | Status |
|---|---|---|
| Find schemes your family can check | உங்கள் குடும்பத்திற்கு ஏற்ற திட்டங்களைத் தேடுங்கள் | needs human check |
| Answer five short questions. We suggest government schemes to check, say why, and list the papers to carry. | ஐந்து சிறிய கேள்விகளுக்குப் பதில் சொல்லுங்கள். நீங்கள் சரிபார்க்க வேண்டிய அரசுத் திட்டங்களை நாங்கள் பரிந்துரைப்போம். காரணத்தையும், எடுத்துச் செல்ல வேண்டிய ஆவணங்களையும் சொல்வோம். | needs human check |
| Choose your language | உங்கள் மொழியைத் தேர்ந்தெடுங்கள் | needs human check |
| Your privacy | உங்கள் தனியுரிமை | needs human check |
| We never ask for your name, phone number, address, Aadhaar or any ID number. | உங்கள் பெயர், தொலைபேசி எண், முகவரி, ஆதார் அல்லது வேறு எந்த அடையாள எண்ணையும் நாங்கள் கேட்க மாட்டோம். | needs human check |
| Your answers stay on this device. They are not sent to anyone. | உங்கள் பதில்கள் இந்தச் சாதனத்திலேயே இருக்கும். யாருக்கும் அனுப்பப்படாது. | needs human check |
| You can delete everything at any time. | எப்போது வேண்டுமானாலும் எல்லாவற்றையும் அழிக்கலாம். | needs human check |
| I agree, start | சம்மதம், தொடங்கு | needs human check |
| Continue | தொடர்க | needs human check |
| No, thanks | வேண்டாம், நன்றி | needs human check |
| That is fine. We will not ask you anything. You can still read about the schemes on their official websites, or ask a volunteer or your local office. | பரவாயில்லை. நாங்கள் உங்களிடம் எதுவும் கேட்க மாட்டோம். திட்டங்களைப் பற்றி அவற்றின் அதிகாரப்பூர்வ இணையதளங்களில் படிக்கலாம். அல்லது ஒரு தன்னார்வலரிடமோ உள்ளூர் அலுவலகத்திலோ கேட்கலாம். | needs human check |

### Tamil: Remember switch

| English | Tamil | Status |
|---|---|---|
| Remember on this device | இந்தச் சாதனத்தில் நினைவில் வை | needs human check |
| Leave this off if other people use this device. When it is off, your answers disappear when you close the page. | இந்தச் சாதனத்தை வேறு யாராவது பயன்படுத்தினால், இதை டிக் செய்ய வேண்டாம். டிக் செய்யாவிட்டால், பக்கத்தை மூடியதும் உங்கள் பதில்கள் மறைந்துவிடும். | needs human check |

### Tamil: Questions

| English | Tamil | Status |
|---|---|---|
| Question {n} of {total} | கேள்வி {n} / {total} | needs human check |
| You can skip this one. | இந்தக் கேள்வியை நீங்கள் தவிர்க்கலாம். | needs human check |
| Skip | தவிர் | needs human check |
| your answer now | இப்போதைய உங்கள் பதில் | needs human check |
| Hello! There are no wrong answers. | வணக்கம்! இங்கே தவறான பதில் என்று எதுவும் இல்லை. | needs human check |
| You said: | நீங்கள் சொன்னது: | needs human check |
| Which age group are you in? | உங்கள் வயது என்ன? | needs human check |
| What work do you do? | நீங்கள் என்ன வேலை செய்கிறீர்கள்? | needs human check |
| About how much does your whole family earn in a year? | உங்கள் முழுக் குடும்பத்தின் ஆண்டு வருமானம் சுமார் எவ்வளவு? | needs human check |
| What do you need help with most? | உங்களுக்கு எதில் அதிகம் உதவி தேவை? | needs human check |
| Do you live in a village or in a town? | நீங்கள் கிராமத்தில் வசிக்கிறீர்களா, நகரத்தில் வசிக்கிறீர்களா? | needs human check |

### Tamil: Results

| English | Tamil | Status |
|---|---|---|
| Your suggestions | உங்களுக்கான பரிந்துரைகள் | needs human check |
| Suggested for you | AI பரிந்துரைகள் | needs human check |
| Chosen by the AI and passed by the rule check. The best match comes first. | இவற்றை AI தேர்ந்தெடுத்தது. விதிச் சரிபார்ப்பிலும் இவை பொருந்தின. மிகவும் பொருத்தமானது முதலில் உள்ளது. | needs human check |
| Also worth checking | இவற்றையும் சரிபார்க்கலாம் | needs human check |
| These come from the scheme rules, not from the AI. | இவை திட்ட விதிகளின்படி வந்தவை. AI தேர்ந்தெடுத்தவை அல்ல. | needs human check |
| Suggested because {reasons}. | பரிந்துரைக்கக் காரணம்: {reasons}. | needs human check |
| The basic rules fit because {reasons}. | அடிப்படை விதிகள் பொருந்தக் காரணம்: {reasons}. | needs human check |
| See details of {scheme} | {scheme} விவரங்களைப் பார் | needs human check |
| See details | விவரங்களைப் பார் | needs human check |
| None of our four schemes helps with housing, so we will not force a match. Please ask your panchayat, municipal office or a volunteer about housing help. | எங்களிடம் உள்ள நான்கு திட்டங்களில் எதுவும் வீட்டு வசதிக்கு உதவாது. எனவே பொருந்தாத ஒன்றை நாங்கள் காட்ட மாட்டோம். வீட்டு வசதி உதவி பற்றி உங்கள் ஊராட்சி, நகராட்சி அலுவலகம் அல்லது ஒரு தன்னார்வலரிடம் கேளுங்கள். | needs human check |
| The AI did not find a clear match, but the basic rules of the scheme below fit your answers. Please check it. | AI-க்குத் தெளிவான பொருத்தம் கிடைக்கவில்லை. ஆனால் கீழே உள்ள திட்டத்தின் அடிப்படை விதிகள் உங்கள் பதில்களுக்குப் பொருந்துகின்றன. அதைச் சரிபாருங்கள். | needs human check |
| We are sorry, none of our four schemes clearly fits your answers. This does not mean there is no help for you. A volunteer or your local office may know other schemes. | மன்னிக்கவும், எங்களிடம் உள்ள நான்கு திட்டங்களில் எதுவும் உங்கள் பதில்களுக்குத் தெளிவாகப் பொருந்தவில்லை. உங்களுக்கு உதவியே இல்லை என்று இதற்கு அர்த்தம் அல்ல. ஒரு தன்னார்வலருக்கோ உள்ளூர் அலுவலகத்திற்கோ வேறு திட்டங்கள் தெரிந்திருக்கலாம். | needs human check |
| Your answers | உங்கள் பதில்கள் | needs human check |
| Change | மாற்று | needs human check |
| What next? | அடுத்து என்ன? | needs human check |
| Training and job pathways | பயிற்சி மற்றும் வேலை வழிகள் | needs human check |
| Get help from a volunteer | தன்னார்வலரிடம் உதவி பெற | needs human check |
| See how the AI decided | AI எப்படி முடிவு செய்தது என்று பார் | needs human check |
| Tell us if this helped | இது உதவியதா என்று சொல்லுங்கள் | needs human check |

### Tamil: Scheme details: headings

| English | Tamil | Status |
|---|---|---|
| What you get | உங்களுக்கு என்ன கிடைக்கும் | needs human check |
| Who it is for | யாருக்கானது | needs human check |
| Basic conditions | அடிப்படை நிபந்தனைகள் | needs human check |
| Who may not get it, and limits | யாருக்குக் கிடைக்காமல் போகலாம், மற்றும் வரம்புகள் | needs human check |
| Difficult words | கடினமான சொற்கள் | needs human check |
| Papers to carry | எடுத்துச் செல்ல வேண்டிய ஆவணங்கள் | needs human check |
| Tick what you already have. | உங்களிடம் ஏற்கெனவே உள்ளவற்றை டிக் செய்யுங்கள். | needs human check |
| {done} of {total} ready | {total} ஆவணங்களில் {done} தயார் | needs human check |
| Official helpline | அதிகாரப்பூர்வ உதவி எண் | needs human check |
| If you live in {state} | நீங்கள் வசிக்கும் மாநிலம் {state} என்றால் | needs human check |
| Open the official website | அதிகாரப்பூர்வ இணையதளத்தைத் திற | needs human check |
| Where we checked these facts | இந்தத் தகவல்களை நாங்கள் சரிபார்த்த இடம் | needs human check |
| Status | தற்போதைய நிலை | needs human check |

### Tamil: Training and jobs: headings

| English | Tamil | Status |
|---|---|---|
| Options linked to your need: {need}. | உங்கள் தேவைக்கு ஏற்ற வழிகள்: {need}. | needs human check |
| Answer the questions to see only the options for your need and age. | உங்கள் தேவைக்கும் வயதுக்கும் ஏற்ற வழிகளை மட்டும் பார்க்க, முதலில் கேள்விகளுக்குப் பதில் சொல்லுங்கள். | needs human check |
| Training does not solve this need directly. These options may help someone in your family to earn more. | பயிற்சி இந்தத் தேவையை நேரடியாகத் தீர்க்காது. ஆனால் உங்கள் குடும்பத்தில் ஒருவர் அதிகம் சம்பாதிக்க இந்த வழிகள் உதவலாம். | needs human check |
| We do not show live job openings. | தற்போதைய வேலைவாய்ப்புப் பட்டியலை நாங்கள் காட்டுவதில்லை. | needs human check |
| Open {name} | {name} பக்கத்தைத் திற | needs human check |
| Free helpline | இலவச உதவி எண் | needs human check |
| We have no verified training option for this need and age. A volunteer or your local office can help. | இந்தத் தேவைக்கும் வயதுக்கும் ஏற்ற, சரிபார்க்கப்பட்ட பயிற்சி எதுவும் எங்களிடம் இல்லை. ஒரு தன்னார்வலர் அல்லது உள்ளூர் அலுவலகம் உதவலாம். | needs human check |

### Tamil: Feedback

| English | Tamil | Status |
|---|---|---|
| Did this help you? | இது உங்களுக்கு உதவியதா? | needs human check |
| Yes, it helped | ஆம், உதவியது | needs human check |
| No, not really | இல்லை, அதிகம் உதவவில்லை | needs human check |
| Thank you! We are glad it helped. | நன்றி! உதவியதில் மகிழ்ச்சி. | needs human check |
| Thank you for telling us. A volunteer may be able to help you better. | சொன்னதற்கு நன்றி. ஒரு தன்னார்வலர் உங்களுக்கு இன்னும் நன்றாக உதவலாம். | needs human check |
| Your feedback stays on this device. Nobody else can see it, not even our team. | உங்கள் கருத்து இந்தச் சாதனத்திலேயே இருக்கும். வேறு யாரும், எங்கள் குழுவும் கூட, அதைப் பார்க்க முடியாது. | needs human check |

### Tamil: Help from a volunteer

| English | Tamil | Status |
|---|---|---|
| You can show this page to a volunteer, a teacher or an officer. They can help you check a scheme and fill in the form. | இந்தப் பக்கத்தை ஒரு தன்னார்வலர், ஆசிரியர் அல்லது அதிகாரியிடம் காட்டலாம். திட்டத்தைச் சரிபார்க்கவும் படிவத்தை நிரப்பவும் அவர்கள் உதவலாம். | needs human check |
| Where to ask | எங்கே கேட்கலாம் | needs human check |
| A teacher or a volunteer you trust | நீங்கள் நம்பும் ஆசிரியர் அல்லது தன்னார்வலர் | needs human check |
| Your panchayat, municipal or ward office | உங்கள் ஊராட்சி, நகராட்சி அல்லது வார்டு அலுவலகம் | needs human check |
| A Common Service Centre (CSC). They may charge a small fee, so ask first | பொதுச் சேவை மையம் (CSC). அங்கே சிறிய கட்டணம் கேட்கலாம், எனவே முதலில் கேளுங்கள் | needs human check |
| For health cover: a hospital that is part of PM-JAY | மருத்துவக் காப்பீட்டுக்கு: PM-JAY திட்டத்தில் உள்ள ஒரு மருத்துவமனை | needs human check |
| What to carry | எவற்றை எடுத்துச் செல்ல வேண்டும் | needs human check |
| For the schemes on your results page: | உங்கள் பரிந்துரைப் பக்கத்தில் உள்ள திட்டங்களுக்கு: | needs human check |
| Answer the questions first to see the exact papers for your schemes. Most schemes ask for Aadhaar and bank account details. | உங்கள் திட்டங்களுக்குத் தேவையான சரியான ஆவணங்களைப் பார்க்க, முதலில் கேள்விகளுக்குப் பதில் சொல்லுங்கள். பெரும்பாலான திட்டங்களுக்கு ஆதாரும் வங்கிக் கணக்கு விவரங்களும் தேவை. | needs human check |
| What to ask | என்ன கேட்க வேண்டும் | needs human check |
| Is this scheme open now, and what is the last date? | இந்தத் திட்டம் இப்போது நடைமுறையில் உள்ளதா? கடைசி தேதி என்ன? | needs human check |
| Does my family meet all the conditions? | எங்கள் குடும்பம் எல்லா நிபந்தனைகளையும் பூர்த்தி செய்கிறதா? | needs human check |
| Which papers are missing, and where do I get them? | எந்த ஆவணங்கள் இல்லை? அவற்றை எங்கே பெறலாம்? | needs human check |
| Is there any fee? Can I get a receipt or an application number? | கட்டணம் ஏதாவது உண்டா? ரசீது அல்லது விண்ணப்ப எண் கிடைக்குமா? | needs human check |
| Official helplines | அதிகாரப்பூர்வ உதவி எண்கள் | needs human check |
| We checked these numbers on official websites. | இந்த எண்களை அதிகாரப்பூர்வ இணையதளங்களில் சரிபார்த்தோம். | needs human check |
| Stay safe | பாதுகாப்பாக இருங்கள் | needs human check |
| Never share a one-time password (OTP), a PIN or a bank password with a caller. | ஒருமுறைக் கடவுச்சொல் (OTP), PIN அல்லது வங்கிக் கடவுச்சொல்லை, அழைப்பவர் யாரிடமும் சொல்லாதீர்கள். | needs human check |

### Tamil: How it works

| English | Tamil | Status |
|---|---|---|
| The problem | பிரச்சினை | needs human check |
| Many families do not know which government schemes they can apply for. The rules are long, and the information is on many different websites. | எந்த அரசுத் திட்டங்களுக்கு விண்ணப்பிக்கலாம் என்று பல குடும்பங்களுக்குத் தெரிவதில்லை. விதிகள் நீளமானவை. தகவல்கள் பல இணையதளங்களில் சிதறிக் கிடக்கின்றன. | needs human check |
| How the AI decided | AI எப்படி முடிவு செய்தது | needs human check |
| Our AI is a decision tree. It is like a flowchart: it asks one yes-or-no question at a time until it reaches an end point. | எங்கள் AI ஒரு முடிவு மரம் (decision tree). அது ஒரு பாய்வுப் படம் போன்றது. முடிவுப் புள்ளியை அடையும் வரை, ஒவ்வொன்றாக ஆம் அல்லது இல்லை என்ற கேள்விகளைக் கேட்கும். | needs human check |
| You have not answered the questions yet, so this is an example: a farmer in a village with a low income who needs help with farming. | நீங்கள் இன்னும் கேள்விகளுக்குப் பதில் சொல்லவில்லை. எனவே இது ஒரு எடுத்துக்காட்டு: கிராமத்தில் வசிக்கும், குறைந்த வருமானம் உள்ள, விவசாயத்தில் உதவி தேவைப்படும் ஒரு விவசாயி. | needs human check |
| This is the real path for your own answers. | இது உங்கள் பதில்களுக்கான உண்மையான பாதை. | needs human check |
| Yes | ஆம் | needs human check |
| No | இல்லை | needs human check |
| End point | முடிவுப் புள்ளி | needs human check |
| The tree learned from made-up families. In training, {samples} of them reached this same end point. This is how they were labelled: | இந்த மரம் கற்பனைக் குடும்பங்களை வைத்துக் கற்றது. பயிற்சியின்போது அவற்றில் {samples} குடும்பங்கள் இதே முடிவுப் புள்ளியை அடைந்தன. அவற்றுக்கு வைக்கப்பட்ட பெயர்கள்: | needs human check |
| This is not your chance of getting the scheme. | திட்டம் உங்களுக்குக் கிடைக்கும் வாய்ப்பு எவ்வளவு என்பதை இந்த எண்கள் காட்டவில்லை. | needs human check |
| No clear match | தெளிவான பொருத்தம் இல்லை | needs human check |
| Then the rule check | பிறகு விதிச் சரிபார்ப்பு | needs human check |
| The rules are checked after the AI. A scheme that clearly does not fit is removed, even if the AI picked it. | AI-க்குப் பிறகு விதிகள் சரிபார்க்கப்படுகின்றன. தெளிவாகப் பொருந்தாத திட்டத்தை AI தேர்ந்தெடுத்திருந்தாலும், அது நீக்கப்படும். | needs human check |
| Fits the rules | விதிகளுக்குப் பொருந்துகிறது | needs human check |
| Does not fit | பொருந்தவில்லை | needs human check |
| The rule check removed this AI suggestion | AI பரிந்துரைத்த இதை விதிச் சரிபார்ப்பு நீக்கியது | needs human check |
| The real test score | உண்மையான சோதனை மதிப்பெண் | needs human check |
| The tree gave the expected label for {score} of {tested} made-up families that it had never seen before. | மரம் இதுவரை பார்க்காத {tested} கற்பனைக் குடும்பங்களில் {score} குடும்பங்களுக்கு எதிர்பார்த்த பதிலைக் கொடுத்தது. | needs human check |
| We changed {noise} of the {profiles} labels to wrong ones on purpose, because real data has mistakes too. So a perfect score is not possible. | {profiles} பதில்களில் {noise} பதில்களை நாங்கள் வேண்டுமென்றே தவறாக மாற்றினோம். ஏனெனில் உண்மையான தரவிலும் தவறுகள் இருக்கும். எனவே முழு மதிப்பெண் பெற முடியாது. | needs human check |
| Is it fair to different groups? | எல்லாப் பிரிவினருக்கும் சமமாக வேலை செய்கிறதா? | needs human check |
| Gender is never given to the AI. We use it only to check that the score is similar for everyone. | பாலினத்தை AI-க்கு ஒருபோதும் கொடுப்பதில்லை. மதிப்பெண் எல்லோருக்கும் ஏறக்குறைய ஒரே மாதிரி உள்ளதா என்று பார்க்க மட்டுமே அதைப் பயன்படுத்துகிறோம். | needs human check |
| Families tested | சோதித்த குடும்பங்கள் | needs human check |
| Women | பெண்கள் | needs human check |
| Men | ஆண்கள் | needs human check |
| Other gender | பிற பாலினம் | needs human check |
| Village | கிராமம் | needs human check |
| Town or city | நகரம் | needs human check |
| Place skipped | இடம் தவிர்க்கப்பட்டது | needs human check |
| The limits | வரம்புகள் | needs human check |
| The AI learned from made-up families, not real ones. The score shows it learned our rules well. It does not prove that the advice is right for every real family. | AI கற்பனைக் குடும்பங்களை வைத்துக் கற்றது, உண்மையான குடும்பங்களை வைத்து அல்ல. அது எங்கள் விதிகளை நன்றாகக் கற்றது என்பதை மதிப்பெண் காட்டுகிறது. ஒவ்வொரு உண்மையான குடும்பத்திற்கும் இந்த ஆலோசனை சரி என்று அது நிரூபிக்காது. | needs human check |
| It knows only four schemes. There are many more. | இதற்கு நான்கு திட்டங்கள் மட்டுமே தெரியும். இன்னும் பல திட்டங்கள் உள்ளன. | needs human check |
| It asks only five questions, so it cannot check every condition. | இது ஐந்து கேள்விகள் மட்டுமே கேட்கிறது. எனவே எல்லா நிபந்தனைகளையும் சரிபார்க்க முடியாது. | needs human check |
| Scheme rules change. Always check the official website. | திட்ட விதிகள் மாறும். எப்போதும் அதிகாரப்பூர்வ இணையதளத்தைப் பாருங்கள். | needs human check |

### Tamil: About

| English | Tamil | Status |
|---|---|---|
| About this project | இந்தச் செயல்திட்டம் பற்றி | needs human check |
| An AI Approach to Poverty Reduction | வறுமையைக் குறைக்க ஒரு AI அணுகுமுறை | needs human check |
| A Class XII Artificial Intelligence practical project. | XII-ஆம் வகுப்புச் செயற்கை நுண்ணறிவுப் பாடத்தின் செய்முறைத் திட்டம். | needs human check |
| School | பள்ளி | needs human check |
| Maharishi Vidya Mandir, Avadi | மகரிஷி வித்யா மந்திர், ஆவடி | needs human check |
| Class | வகுப்பு | needs human check |
| Guided by | வழிகாட்டி | needs human check |
| Team | குழு | needs human check |
| Scheme Helper is made by students. It is not linked to the Government of India or to any scheme. | Scheme Helper மாணவர்களால் உருவாக்கப்பட்டது. இதற்கு இந்திய அரசுடனோ எந்தத் திட்டத்துடனோ தொடர்பு இல்லை. | needs human check |

### Tamil: Home page

| English | Tamil | Status |
|---|---|---|
| Your family may be able to get help. Find out what to check. | உங்கள் குடும்பத்திற்கு உதவி கிடைக்கலாம். எதைச் சரிபார்க்கலாம் என்று பாருங்கள். | needs human check |
| Five easy questions. No name, no login, no fee. Scheme Helper suggests government schemes, says why, and lists the papers to carry. | ஐந்து எளிய கேள்விகள். பெயர் வேண்டாம், உள்நுழைவு வேண்டாம், கட்டணம் இல்லை. Scheme Helper அரசுத் திட்டங்களைப் பரிந்துரைக்கும், காரணம் சொல்லும், தேவையான ஆவணங்களைப் பட்டியலிடும். | needs human check |
| Example of a chat | உரையாடலின் எடுத்துக்காட்டு | needs human check |
| Farming | விவசாயம் | needs human check |
| You could check PM-KISAN. | நீங்கள் PM-KISAN திட்டத்தைச் சரிபார்க்கலாம். | needs human check |
| Suggested because you work in farming and you need help with farming. | பரிந்துரைக்கக் காரணம்: உங்கள் வேலை விவசாயம் மற்றும் உங்களுக்கு விவசாயத்தில் உதவி தேவை. | needs human check |
| Poverty has fallen, but help must still reach each family | வறுமை குறைந்துள்ளது, ஆனால் உதவி இன்னும் ஒவ்வொரு குடும்பத்தையும் சென்றடைய வேண்டும் | needs human check |
| The share of people living in poverty fell between 2015-16 and 2019-21. Still, a family can only use a scheme if it knows about it, understands the rules and has the right papers. | 2015-16 முதல் 2019-21 வரை, வறுமையில் வாழும் மக்களின் விகிதம் குறைந்தது. ஆனாலும், ஒரு திட்டத்தைப் பற்றித் தெரிந்து, விதிகளைப் புரிந்து, சரியான ஆவணங்கள் இருந்தால்தான் ஒரு குடும்பம் அதைப் பயன்படுத்த முடியும். | needs human check |
| of people in India were living in poverty in {years} | இந்திய மக்கள் {years} காலத்தில் வறுமையில் வாழ்ந்தனர் | needs human check |
| This counts health, education and living conditions together (multidimensional poverty). | இது உடல்நலம், கல்வி, வாழ்க்கை நிலை ஆகியவற்றைச் சேர்த்துக் கணக்கிடுகிறது (பல பரிமாண வறுமை). | needs human check |
| Source: NITI Aayog, in a PIB release of 17 July 2023 | ஆதாரம்: நிதி ஆயோக், 17 ஜூலை 2023 PIB செய்திக் குறிப்பு | needs human check |
| Answer | பதில் சொல்லுங்கள் | needs human check |
| Tap your answers to five short questions. You can skip the last one. | ஐந்து சிறிய கேள்விகளுக்கான பதில்களைத் தொடுங்கள். கடைசிக் கேள்வியைத் தவிர்க்கலாம். | needs human check |
| See why | காரணத்தைப் பாருங்கள் | needs human check |
| A small AI on your device suggests schemes, and a rule check removes wrong ones. | உங்கள் சாதனத்தில் உள்ள ஒரு சிறிய AI திட்டங்களைப் பரிந்துரைக்கும். விதிச் சரிபார்ப்பு தவறானவற்றை நீக்கும். | needs human check |
| Check | சரிபாருங்கள் | needs human check |
| Collect the papers and confirm on the official website or with a local officer. | ஆவணங்களைச் சேகரியுங்கள். அதிகாரப்பூர்வ இணையதளத்திலோ உள்ளூர் அதிகாரியிடமோ உறுதி செய்யுங்கள். | needs human check |
| The four schemes we cover | எங்களிடம் உள்ள நான்கு திட்டங்கள் | needs human check |
| What we promise | எங்கள் வாக்குறுதிகள் | needs human check |
| No name, phone number, address, Aadhaar or ID number | பெயர், தொலைபேசி எண், முகவரி, ஆதார், அடையாள எண் எதுவும் கேட்க மாட்டோம் | needs human check |
| No login, no ads and no tracking | உள்நுழைவு இல்லை, விளம்பரம் இல்லை, கண்காணிப்பு இல்லை | needs human check |
| Your answers stay on your device | உங்கள் பதில்கள் உங்கள் சாதனத்திலேயே இருக்கும் | needs human check |
| One button deletes everything | ஒரே பொத்தான் எல்லாவற்றையும் அழிக்கும் | needs human check |
| Install it like an app | ஒரு செயலி போல நிறுவுங்கள் | needs human check |
| Once installed, it opens like an app and also works without internet. | நிறுவிய பிறகு, இது ஒரு செயலி போலத் திறக்கும், இணையம் இல்லாமலும் வேலை செய்யும். | needs human check |
| Your device looks like: {device} | உங்கள் சாதனம்: {device} | needs human check |
| Choose your device to see the steps. | வழிமுறைகளைப் பார்க்க உங்கள் சாதனத்தைத் தேர்ந்தெடுங்கள். | needs human check |
| Choose a device | சாதனத்தைத் தேர்ந்தெடுங்கள் | needs human check |
| iPhone or iPad | iPhone அல்லது iPad | needs human check |
| Open this website in Microsoft Edge or Google Chrome. | இந்த இணையதளத்தை Microsoft Edge அல்லது Google Chrome உலாவியில் திறக்கவும். | needs human check |
| Click the install icon at the right end of the address bar. | முகவரிப் பட்டையின் வலது முனையில் உள்ள நிறுவல் சின்னத்தைச் சொடுக்கவும். | needs human check |
| Click “Install”. You can then open Scheme Helper from the Start menu. | “Install” என்பதைச் சொடுக்கவும். பிறகு Scheme Helper-ஐ Start மெனுவிலிருந்து திறக்கலாம். | needs human check |
| Open this website in Google Chrome. | இந்த இணையதளத்தை Google Chrome உலாவியில் திறக்கவும். | needs human check |
| Tap the menu with three dots near the address bar. | முகவரிப் பட்டைக்கு அருகில் உள்ள மூன்று புள்ளி மெனுவைத் தொடவும். | needs human check |
| Tap “Install and create shortcut”, then “Install”. Some phones say “Add to Home screen”. | “Install and create shortcut” என்பதைத் தொட்டு, பிறகு “Install” என்பதைத் தொடவும். சில தொலைபேசிகளில் “Add to Home screen” என்று இருக்கும். | needs human check |
| Open this website in Safari. | இந்த இணையதளத்தை Safari உலாவியில் திறக்கவும். | needs human check |
| Tap the “Share” button. If you do not see it, first tap the “Page Menu” or “More” button next to the address, then “Share”. | “Share” பொத்தானைத் தொடவும். அது தெரியவில்லை என்றால், முதலில் முகவரிக்கு அருகில் உள்ள “Page Menu” அல்லது “More” பொத்தானைத் தொட்டு, பிறகு “Share” என்பதைத் தொடவும். | needs human check |
| Scroll down and tap “Add to Home Screen”. If you do not see it, tap “View More” first. | கீழே நகர்த்தி “Add to Home Screen” என்பதைத் தொடவும். அது தெரியவில்லை என்றால், முதலில் “View More” என்பதைத் தொடவும். | needs human check |
| Keep “Open as Web App” on, then tap “Add”. | “Open as Web App” இயக்கத்தில் இருக்கட்டும். பிறகு “Add” என்பதைத் தொடவும். | needs human check |

### Tamil: Reasons (they follow "Suggested because")

| English | Tamil | Status |
|---|---|---|
| you are under 18 | உங்கள் வயது 18-க்குக் கீழ் | needs human check |
| you are 18 to 35 | உங்கள் வயது 18 முதல் 35 வரை | needs human check |
| you are 36 to 59 | உங்கள் வயது 36 முதல் 59 வரை | needs human check |
| you are 60 to 69 | உங்கள் வயது 60 முதல் 69 வரை | needs human check |
| you are 70 or above | உங்கள் வயது 70 அல்லது அதற்கு மேல் | needs human check |
| you work in farming | உங்கள் வேலை விவசாயம் | needs human check |
| you do daily-wage work | உங்கள் வேலை தினக்கூலி | needs human check |
| you run a small business | உங்கள் வேலை சிறு வணிகம் | needs human check |
| you are a student | நீங்கள் மாணவர் | needs human check |
| you are unemployed | உங்களுக்கு இப்போது வேலை இல்லை | needs human check |
| you do other work | உங்கள் வேலை வேறு வகை | needs human check |
| your family earns up to ₹1.2 lakh a year | உங்கள் குடும்ப வருமானம் ஆண்டுக்கு ₹1.2 லட்சம் வரை | needs human check |
| your family earns ₹1.2 lakh to ₹2.5 lakh a year | உங்கள் குடும்ப வருமானம் ஆண்டுக்கு ₹1.2 லட்சம் முதல் ₹2.5 லட்சம் வரை | needs human check |
| your family earns ₹2.5 lakh to ₹4.5 lakh a year | உங்கள் குடும்ப வருமானம் ஆண்டுக்கு ₹2.5 லட்சம் முதல் ₹4.5 லட்சம் வரை | needs human check |
| your family earns ₹4.5 lakh to ₹8 lakh a year | உங்கள் குடும்ப வருமானம் ஆண்டுக்கு ₹4.5 லட்சம் முதல் ₹8 லட்சம் வரை | needs human check |
| your family earns above ₹8 lakh a year | உங்கள் குடும்ப வருமானம் ஆண்டுக்கு ₹8 லட்சத்திற்கு மேல் | needs human check |
| you need help with farming | உங்களுக்கு விவசாயத்தில் உதவி தேவை | needs human check |
| you need help with health | உங்களுக்கு மருத்துவ உதவி தேவை | needs human check |
| you need help with education | உங்களுக்குக் கல்வியில் உதவி தேவை | needs human check |
| you need help with finding work | உங்களுக்கு வேலை தேட உதவி தேவை | needs human check |
| you need help with housing | உங்களுக்கு வீட்டு வசதியில் உதவி தேவை | needs human check |
| you live in a village | நீங்கள் கிராமத்தில் வசிக்கிறீர்கள் | needs human check |
| you live in a town or city | நீங்கள் நகரத்தில் வசிக்கிறீர்கள் | needs human check |
| you skipped the village or town question | கிராமமா நகரமா என்ற கேள்வியைத் தவிர்த்தீர்கள் | needs human check |

### Tamil: Questions the decision tree asks

| English | Tamil | Status |
|---|---|---|
| Are you under 18? | உங்கள் வயது 18-க்குக் கீழ் உள்ளதா? | needs human check |
| Are you 35 or younger? | உங்கள் வயது 35 அல்லது அதற்குக் கீழ் உள்ளதா? | needs human check |
| Are you 59 or younger? | உங்கள் வயது 59 அல்லது அதற்குக் கீழ் உள்ளதா? | needs human check |
| Are you 69 or younger? | உங்கள் வயது 69 அல்லது அதற்குக் கீழ் உள்ளதா? | needs human check |
| Does your family earn ₹1.2 lakh a year or less? | உங்கள் குடும்ப வருமானம் ஆண்டுக்கு ₹1.2 லட்சம் அல்லது அதற்குக் கீழ் உள்ளதா? | needs human check |
| Does your family earn ₹2.5 lakh a year or less? | உங்கள் குடும்ப வருமானம் ஆண்டுக்கு ₹2.5 லட்சம் அல்லது அதற்குக் கீழ் உள்ளதா? | needs human check |
| Does your family earn ₹4.5 lakh a year or less? | உங்கள் குடும்ப வருமானம் ஆண்டுக்கு ₹4.5 லட்சம் அல்லது அதற்குக் கீழ் உள்ளதா? | needs human check |
| Does your family earn ₹8 lakh a year or less? | உங்கள் குடும்ப வருமானம் ஆண்டுக்கு ₹8 லட்சம் அல்லது அதற்குக் கீழ் உள்ளதா? | needs human check |
| Is your work farming? | உங்கள் வேலை விவசாயமா? | needs human check |
| Is your work daily-wage work? | உங்கள் வேலை தினக்கூலியா? | needs human check |
| Do you run a small business? | நீங்கள் சிறு வணிகம் செய்கிறீர்களா? | needs human check |
| Are you a student? | நீங்கள் மாணவரா? | needs human check |
| Are you unemployed? | உங்களுக்கு இப்போது வேலை இல்லையா? | needs human check |
| Did you choose “Other” as your work? | வேலைக்கு “மற்றவை” என்று தேர்ந்தெடுத்தீர்களா? | needs human check |
| Is farming your main need? | உங்கள் முக்கியத் தேவை விவசாயமா? | needs human check |
| Is health your main need? | உங்கள் முக்கியத் தேவை மருத்துவமா? | needs human check |
| Is education your main need? | உங்கள் முக்கியத் தேவை கல்வியா? | needs human check |
| Is employment your main need? | உங்கள் முக்கியத் தேவை வேலைவாய்ப்பா? | needs human check |
| Is housing your main need? | உங்கள் முக்கியத் தேவை வீட்டு வசதியா? | needs human check |
| Do you live in a village? | நீங்கள் கிராமத்தில் வசிக்கிறீர்களா? | needs human check |
| Do you live in a town or city? | நீங்கள் நகரத்தில் வசிக்கிறீர்களா? | needs human check |
| Did you skip the village or town question? | கிராமமா நகரமா என்ற கேள்வியைத் தவிர்த்தீர்களா? | needs human check |

### Tamil: Difficult words explained

| English | Tamil | Status |
|---|---|---|
| An electronic identity check using Aadhaar, usually with a one-time password or a fingerprint. | ஆதார் மூலம் செய்யும் மின்னணு அடையாளச் சரிபார்ப்பு. பொதுவாக ஒருமுறைக் கடவுச்சொல் (OTP) அல்லது கைரேகை மூலம் செய்யப்படும். | needs human check |
| Land record | நில ஆவணம் | needs human check |
| The government paper that shows who owns the land. In Tamil Nadu it is called a patta. | நிலம் யாருக்குச் சொந்தம் என்று காட்டும் அரசு ஆவணம். தமிழ்நாட்டில் இது பட்டா எனப்படும். | needs human check |
| Farmer ID | Farmer ID (விவசாயி அடையாள எண்) | needs human check |
| A digital number for a farmer, linked to the land record. | நில ஆவணத்துடன் இணைக்கப்பட்ட, விவசாயிக்கான டிஜிட்டல் எண். | needs human check |
| The 11-character code of your bank branch. It is printed in your passbook. | உங்கள் வங்கிக் கிளையின் 11 எழுத்துக் குறியீடு. இது உங்கள் வங்கிப் புத்தகத்தில் அச்சிடப்பட்டிருக்கும். | needs human check |
| Tenant farmer | குத்தகை விவசாயி | needs human check |
| Someone who farms land that belongs to another person. | வேறொருவருக்குச் சொந்தமான நிலத்தில் விவசாயம் செய்பவர். | needs human check |
| Class IV, Group D and multi-tasking staff | Class IV, Group D, பல்பணி ஊழியர்கள் | needs human check |
| Support staff in government offices, such as office helpers. | அலுவலக உதவியாளர் போன்ற, அரசு அலுவலகங்களின் துணை ஊழியர்கள். | needs human check |
| ASHA worker | ஆஷா (ASHA) பணியாளர் | needs human check |
| A trained health volunteer in the village or town. | கிராமம் அல்லது நகரத்தில் பணியாற்றும், பயிற்சி பெற்ற சுகாதாரத் தன்னார்வலர். | needs human check |
| Anganwadi | அங்கன்வாடி | needs human check |
| A government centre that cares for young children and mothers. | சிறு குழந்தைகளையும் தாய்மார்களையும் கவனிக்கும் அரசு மையம். | needs human check |
| The health scheme for central government employees and pensioners. | மத்திய அரசு ஊழியர்களுக்கும் ஓய்வூதியதாரர்களுக்கும் உள்ள மருத்துவத் திட்டம். | needs human check |
| Income certificate | வருமானச் சான்றிதழ் | needs human check |
| A government paper that states your family's yearly income. | உங்கள் குடும்பத்தின் ஆண்டு வருமானத்தைக் குறிப்பிடும் அரசுச் சான்றிதழ். | needs human check |
| Studies after Class 10. | 10-ஆம் வகுப்புக்குப் பிந்தைய படிப்பு. | needs human check |
| OBC, EBC and DNT | OBC, EBC, DNT | needs human check |
| Other Backward Classes, Economically Backward Classes and De-notified Tribes. These are groups named by the government. | இதர பிற்படுத்தப்பட்ட வகுப்பினர், பொருளாதாரத்தில் பின்தங்கிய வகுப்பினர், சீர்மரபினர். இவை அரசு குறிப்பிட்ட பிரிவுகள். | needs human check |
| Merit scholarship | Merit (தகுதி) உதவித்தொகை | needs human check |
| A scholarship given for good marks or a good test result. | நல்ல மதிப்பெண்களுக்கோ நல்ல தேர்வு முடிவுக்கோ வழங்கப்படும் உதவித்தொகை. | needs human check |
| Welfare scholarship | Welfare (நலத்திட்ட) உதவித்தொகை | needs human check |
| A scholarship for students from certain groups or low-income families. | குறிப்பிட்ட பிரிவுகள் அல்லது குறைந்த வருமானக் குடும்பங்களைச் சேர்ந்த மாணவர்களுக்கான உதவித்தொகை. | needs human check |
| Recognition of Prior Learning | முன்கற்றல் அங்கீகாரம் (Recognition of Prior Learning) | needs human check |
| A test and a certificate for a skill you already learned at work or at home. | வேலையிலோ வீட்டிலோ நீங்கள் ஏற்கெனவே கற்ற திறனுக்கான தேர்வும் சான்றிதழும். | needs human check |
| Entry rule | சேர்க்கை விதி | needs human check |
| What you need before you can join a course, such as passing Class 8. | ஒரு பயிற்சியில் சேரும் முன் உங்களுக்குத் தேவையான தகுதி. எடுத்துக்காட்டாக, 8-ஆம் வகுப்புத் தேர்ச்சி. | needs human check |

### Tamil: Answers to tap

| English | Tamil | Status |
|---|---|---|
| Under 18 | 18 வயதுக்குக் கீழ் | needs human check |
| 18 to 35 | 18 முதல் 35 வரை | needs human check |
| 36 to 59 | 36 முதல் 59 வரை | needs human check |
| 60 to 69 | 60 முதல் 69 வரை | needs human check |
| 70 or above | 70 அல்லது அதற்கு மேல் | needs human check |
| Daily-wage work | தினக்கூலி வேலை | needs human check |
| Small business | சிறு வணிகம் | needs human check |
| Student | மாணவர் | needs human check |
| Unemployed | வேலை இல்லை | needs human check |
| Other | மற்றவை | needs human check |
| Up to ₹1.2 lakh a year | ஆண்டுக்கு ₹1.2 லட்சம் வரை | needs human check |
| about ₹10,000 a month or less | மாதம் சுமார் ₹10,000 அல்லது குறைவு | needs human check |
| ₹1.2 lakh to ₹2.5 lakh a year | ஆண்டுக்கு ₹1.2 லட்சம் முதல் ₹2.5 லட்சம் வரை | needs human check |
| about ₹10,000 to ₹21,000 a month | மாதம் சுமார் ₹10,000 முதல் ₹21,000 வரை | needs human check |
| ₹2.5 lakh to ₹4.5 lakh a year | ஆண்டுக்கு ₹2.5 லட்சம் முதல் ₹4.5 லட்சம் வரை | needs human check |
| about ₹21,000 to ₹37,500 a month | மாதம் சுமார் ₹21,000 முதல் ₹37,500 வரை | needs human check |
| ₹4.5 lakh to ₹8 lakh a year | ஆண்டுக்கு ₹4.5 லட்சம் முதல் ₹8 லட்சம் வரை | needs human check |
| about ₹37,500 to ₹67,000 a month | மாதம் சுமார் ₹37,500 முதல் ₹67,000 வரை | needs human check |
| Above ₹8 lakh a year | ஆண்டுக்கு ₹8 லட்சத்திற்கு மேல் | needs human check |
| more than about ₹67,000 a month | மாதம் சுமார் ₹67,000-க்கு மேல் | needs human check |
| Health | மருத்துவம் | needs human check |
| Education | கல்வி | needs human check |
| Employment | வேலைவாய்ப்பு | needs human check |
| Housing | வீட்டு வசதி | needs human check |
| Rural (village) | கிராமம் | needs human check |
| Urban (town or city) | நகரம் | needs human check |
| Skipped | தவிர்க்கப்பட்டது | needs human check |

### Tamil: Scheme facts (most important to check)

| English | Tamil | Status |
|---|---|---|
| Pradhan Mantri Kisan Samman Nidhi | பிரதம மந்திரி கிசான் சம்மான் நிதி | needs human check |
| Income support | வருமான உதவி | needs human check |
| ₹6,000 a year for the family, paid into the bank in three parts of ₹2,000. | குடும்பத்திற்கு ஆண்டுக்கு ₹6,000. இது ₹2,000 வீதம் மூன்று தவணைகளாக வங்கிக் கணக்கில் செலுத்தப்படும். | needs human check |
| Farming families who own farm land in their own name. | தங்கள் சொந்தப் பெயரில் விவசாய நிலம் வைத்திருக்கும் விவசாயக் குடும்பங்கள். | needs human check |
| The family owns land that is used for farming, and the land record is in the applicant's own name. | குடும்பத்திற்குச் சொந்தமான நிலத்தில் விவசாயம் நடக்க வேண்டும். நில ஆவணம் விண்ணப்பிப்பவரின் சொந்தப் பெயரில் இருக்க வேண்டும். | needs human check |
| 'Family' means husband, wife and children under 18. One family gets one payment. | 'குடும்பம்' என்பது கணவன், மனைவி, 18 வயதுக்குட்பட்ட குழந்தைகள். ஒரு குடும்பத்திற்கு ஒரு உதவித்தொகை மட்டுமே. | needs human check |
| Village and town land both count, if it is really being farmed. | உண்மையில் விவசாயம் நடந்தால், கிராம நிலம், நகர நிலம் இரண்டும் ஏற்கப்படும். | needs human check |
| e-KYC (an Aadhaar identity check) must be completed. | e-KYC (ஆதார் மூலம் அடையாளச் சரிபார்ப்பு) முடித்திருக்க வேண்டும். | needs human check |
| Tenant farmers and farm workers who do not own the land. | சொந்த நிலம் இல்லாத குத்தகை விவசாயிகள் மற்றும் விவசாயத் தொழிலாளர்கள். | needs human check |
| Families where someone paid income tax in the last assessment year. | கடந்த மதிப்பீட்டு ஆண்டில் யாராவது ஒருவர் வருமான வரி செலுத்திய குடும்பங்கள். | needs human check |
| Families with a serving or retired government employee, except Class IV, Group D and multi-tasking staff. | பணியில் உள்ள அல்லது ஓய்வு பெற்ற அரசு ஊழியர் இருக்கும் குடும்பங்கள். Class IV, Group D, பல்பணி ஊழியர்களுக்கு மட்டும் விலக்கு உண்டு. | needs human check |
| Families with a pensioner who gets ₹10,000 or more a month, with the same exceptions. | மாதம் ₹10,000 அல்லது அதற்கு மேல் ஓய்வூதியம் பெறுபவர் இருக்கும் குடும்பங்கள். மேலே சொன்ன அதே விலக்குகள் இதற்கும் உண்டு. | needs human check |
| Families of practising doctors, engineers, lawyers, chartered accountants and architects. | தொழில் செய்யும் மருத்துவர், பொறியாளர், வழக்கறிஞர், பட்டயக் கணக்காளர், கட்டிடக் கலைஞர் ஆகியோரின் குடும்பங்கள். | needs human check |
| Land bought or received after 1 February 2019, unless it was inherited after a death. | 1 பிப்ரவரி 2019-க்குப் பிறகு வாங்கிய அல்லது பெற்ற நிலம். இறப்புக்குப் பின் வாரிசாகப் பெற்ற நிலத்திற்கு மட்டும் விலக்கு உண்டு. | needs human check |
| Aadhaar card | ஆதார் அட்டை | needs human check |
| Bank account details (account number and IFSC), with the account linked to Aadhaar | வங்கிக் கணக்கு விவரங்கள் (கணக்கு எண், IFSC). கணக்கு ஆதாருடன் இணைக்கப்பட்டிருக்க வேண்டும் | needs human check |
| Land record in your own name | உங்கள் சொந்தப் பெயரில் உள்ள நில ஆவணம் | needs human check |
| Farmer ID, needed for new applicants in many states. Ask if yours is one of them | Farmer ID (விவசாயி அடையாள எண்). பல மாநிலங்களில் புதிய விண்ணப்பத்திற்கு இது தேவை. உங்கள் மாநிலத்தில் தேவையா என்று கேளுங்கள் | needs human check |
| Mobile number (helpful, not compulsory) | கைபேசி எண் (இருந்தால் நல்லது, கட்டாயம் இல்லை) | needs human check |
| Farmer helpline | விவசாயிகளுக்கான உதவி எண் | needs human check |
| The Cabinet has continued the scheme up to 2030-31. | இத்திட்டத்தை 2030-31 வரை தொடர மத்திய அமைச்சரவை முடிவு செய்துள்ளது. | needs human check |
| The scheme is only for farming families. | இத்திட்டம் விவசாயக் குடும்பங்களுக்கு மட்டுமே. | needs human check |
| Ayushman Bharat PM-JAY | ஆயுஷ்மான் பாரத் PM-JAY | needs human check |
| Ayushman Bharat Pradhan Mantri Jan Arogya Yojana | ஆயுஷ்மான் பாரத் பிரதம மந்திரி ஜன் ஆரோக்கிய யோஜனா | needs human check |
| Health cover | மருத்துவக் காப்பீடு | needs human check |
| Free hospital treatment up to ₹5 lakh a year for the family, at hospitals that are part of the scheme. | குடும்பத்திற்கு ஆண்டுக்கு ₹5 லட்சம் வரை இலவச மருத்துவமனைச் சிகிச்சை, இத்திட்டத்தில் உள்ள மருத்துவமனைகளில். | needs human check |
| Low-income families on the government's list, and everyone aged 70 or above. | அரசின் பட்டியலில் உள்ள குறைந்த வருமானக் குடும்பங்கள், மற்றும் 70 வயது அல்லது அதற்கு மேற்பட்ட அனைவரும். | needs human check |
| Aged 70 or above: you can get the card whatever your income is. | 70 வயது அல்லது அதற்கு மேல்: உங்கள் வருமானம் எவ்வளவு இருந்தாலும் அட்டை பெறலாம். | needs human check |
| Below 70: your family must be on the official list. It is based on a 2011 survey of living conditions and type of work, plus families added later. | 70 வயதுக்குக் கீழ்: உங்கள் குடும்பம் அதிகாரப்பூர்வப் பட்டியலில் இருக்க வேண்டும். வாழ்க்கை நிலை, வேலை வகை பற்றிய 2011 கணக்கெடுப்பை வைத்து அந்தப் பட்டியல் உருவானது. பின்னர் மேலும் சில குடும்பங்கள் சேர்க்கப்பட்டன. | needs human check |
| Families of ASHA and Anganwadi workers and helpers are also covered. | ஆஷா மற்றும் அங்கன்வாடிப் பணியாளர்கள், உதவியாளர்களின் குடும்பங்களும் இதில் அடங்கும். | needs human check |
| Aadhaar e-KYC (an identity check) is needed to get the card. | அட்டை பெற ஆதார் e-KYC (அடையாளச் சரிபார்ப்பு) தேவை. | needs human check |
| Low income alone is not enough below age 70. If the family is not on the list, the card is not given. | 70 வயதுக்குக் கீழ், குறைந்த வருமானம் மட்டும் போதாது. குடும்பம் பட்டியலில் இல்லை என்றால் அட்டை கிடைக்காது. | needs human check |
| Treatment is free only at hospitals that have joined the scheme. | இத்திட்டத்தில் சேர்ந்த மருத்துவமனைகளில் மட்டுமே சிகிச்சை இலவசம். | needs human check |
| People aged 70 or above with another government health scheme such as CGHS must choose one. The choice cannot be changed back. | 70 வயது அல்லது அதற்கு மேற்பட்டவர்களுக்கு CGHS போன்ற வேறு அரசு மருத்துவத் திட்டம் இருந்தால், ஒன்றை மட்டும் தேர்ந்தெடுக்க வேண்டும். பிறகு அதை மாற்ற முடியாது. | needs human check |
| Aadhaar card. For people aged 70 or above, this is the only document needed | ஆதார் அட்டை. 70 வயது அல்லது அதற்கு மேற்பட்டவர்களுக்கு இந்த ஒரு ஆவணம் போதும் | needs human check |
| The mobile phone linked to your Aadhaar, for the one-time password | ஒருமுறைக் கடவுச்சொல் (OTP) பெற, உங்கள் ஆதாருடன் இணைக்கப்பட்ட கைபேசி | needs human check |
| Tamil Nadu | தமிழ்நாடு | needs human check |
| Tamil Nadu also has the Chief Minister's Comprehensive Health Insurance Scheme (CMCHIS). Its website says the family income must be below ₹1.2 lakh a year, and asks for an income certificate, the family ration card and Aadhaar. | தமிழ்நாட்டில் முதலமைச்சரின் விரிவான மருத்துவக் காப்பீட்டுத் திட்டமும் (CMCHIS) உள்ளது. குடும்ப வருமானம் ஆண்டுக்கு ₹1.2 லட்சத்திற்குக் கீழ் இருக்க வேண்டும் என்று அதன் இணையதளம் சொல்கிறது. வருமானச் சான்றிதழ், குடும்ப அட்டை (ரேஷன் அட்டை), ஆதார் ஆகியவற்றை அது கேட்கிறது. | needs human check |
| PM-JAY helpline (free, 24 hours) | PM-JAY உதவி எண் (இலவசம், 24 மணி நேரமும்) | needs human check |
| Cards are being issued now. | இப்போது அட்டைகள் வழங்கப்படுகின்றன. | needs human check |
| People aged 70 or above qualify at any income (official). Below 70, the scheme is meant for poorer families, but there is no official income figure, so we use ₹2.5 lakh a year as our own cut-off. | 70 வயது அல்லது அதற்கு மேற்பட்டவர்கள் எந்த வருமானத்திலும் தகுதி பெறுவார்கள் (அதிகாரப்பூர்வ விதி). 70 வயதுக்குக் கீழ், இத்திட்டம் ஏழைக் குடும்பங்களுக்கானது. ஆனால் அதிகாரப்பூர்வ வருமான வரம்பு எதுவும் இல்லை. எனவே ஆண்டுக்கு ₹2.5 லட்சம் என்ற வரம்பை நாங்களே வைத்துள்ளோம். | needs human check |
| Scholarships | கல்வி உதவித்தொகை | needs human check |
| Scholarships on the National Scholarship Portal (NSP) | தேசிய கல்வி உதவித்தொகை இணையதளத்தில் (NSP) உள்ள உதவித்தொகைகள் | needs human check |
| Money for studies, paid into the student's bank account. For example, ₹12,000 a year for selected Class 9 to 12 students, or for the first three years of college. | படிப்புக்கான பணம், மாணவரின் வங்கிக் கணக்கில் செலுத்தப்படும். எடுத்துக்காட்டாக, தேர்ந்தெடுக்கப்பட்ட 9 முதல் 12-ஆம் வகுப்பு மாணவர்களுக்கு, அல்லது கல்லூரியின் முதல் மூன்று ஆண்டுகளுக்கு, ஆண்டுக்கு ₹12,000. | needs human check |
| School and college students from families below the income limit of each scholarship. | ஒவ்வொரு உதவித்தொகையின் வருமான வரம்புக்குக் கீழ் உள்ள குடும்பங்களின் பள்ளி, கல்லூரி மாணவர்கள். | needs human check |
| You are studying in a school, college or course that the scholarship accepts. | உதவித்தொகை ஏற்கும் பள்ளி, கல்லூரி அல்லது படிப்பில் நீங்கள் படிக்க வேண்டும். | needs human check |
| Family income is below the scholarship's limit. Examples: ₹2.5 lakh (post-matric, OBC/EBC/DNT), ₹3.5 lakh (NMMSS, Class 9 to 12), ₹4.5 lakh (PM-USP, college), ₹8 lakh (AICTE Pragati, for girls in technical degree courses). | குடும்ப வருமானம் அந்த உதவித்தொகையின் வரம்புக்குக் கீழ் இருக்க வேண்டும். எடுத்துக்காட்டுகள்: ₹2.5 லட்சம் (post-matric, OBC/EBC/DNT), ₹3.5 லட்சம் (NMMSS, 9 முதல் 12-ஆம் வகுப்பு), ₹4.5 லட்சம் (PM-USP, கல்லூரி), ₹8 லட்சம் (AICTE Pragati, தொழில்நுட்பப் பட்டப் படிப்பில் உள்ள பெண்களுக்கு). | needs human check |
| Some scholarships also need good marks or a selection test. | சில உதவித்தொகைகளுக்கு நல்ல மதிப்பெண்கள் அல்லது ஒரு தேர்வில் தேர்ச்சியும் தேவை. | needs human check |
| You need a One Time Registration (OTR) number from the portal before applying. | விண்ணப்பிக்கும் முன், இணையதளத்தில் ஒருமுறைப் பதிவு (OTR) எண் பெற வேண்டும். | needs human check |
| You can take one merit scholarship at a time. You may also apply for welfare scholarships if you meet their rules. | ஒரு நேரத்தில் ஒரு merit (தகுதி) உதவித்தொகை மட்டுமே பெறலாம். விதிகளைப் பூர்த்தி செய்தால், welfare (நலத்திட்ட) உதவித்தொகைகளுக்கும் விண்ணப்பிக்கலாம். | needs human check |
| The PM-USP college scholarship does not cover distance, correspondence or diploma courses. | PM-USP கல்லூரி உதவித்தொகை, தொலைதூரக் கல்வி, அஞ்சல் வழிக் கல்வி, டிப்ளமோ படிப்புகளுக்குக் கிடையாது. | needs human check |
| Applications close on a fixed date. Each scholarship has its own last date. | விண்ணப்பங்கள் குறிப்பிட்ட தேதியில் முடிவடையும். ஒவ்வொரு உதவித்தொகைக்கும் தனிக் கடைசி தேதி உண்டு. | needs human check |
| Aadhaar number, or Aadhaar enrolment number | ஆதார் எண், அல்லது ஆதார் பதிவு எண் | needs human check |
| A working mobile number, linked to Aadhaar | ஆதாருடன் இணைக்கப்பட்ட, பயன்பாட்டில் உள்ள கைபேசி எண் | needs human check |
| Bank account in the student's name, linked to Aadhaar | மாணவரின் பெயரில், ஆதாருடன் இணைக்கப்பட்ட வங்கிக் கணக்கு | needs human check |
| Family income certificate | குடும்ப வருமானச் சான்றிதழ் | needs human check |
| Mark sheet of the last exam passed | கடைசியாகத் தேர்ச்சி பெற்ற தேர்வின் மதிப்பெண் பட்டியல் | needs human check |
| Caste or category certificate, only if it applies to you | சாதி அல்லது பிரிவுச் சான்றிதழ், உங்களுக்குப் பொருந்தினால் மட்டும் | needs human check |
| Disability certificate, only if it applies to you | மாற்றுத்திறனாளி சான்றிதழ், உங்களுக்குப் பொருந்தினால் மட்டும் | needs human check |
| NSP helpdesk (8 am to 8 pm, except government holidays) | NSP உதவி மையம் (காலை 8 முதல் இரவு 8 வரை, அரசு விடுமுறை நாட்கள் தவிர) | needs human check |
| NSP helpdesk email | NSP உதவி மைய மின்னஞ்சல் | needs human check |
| For 2026-27, many scholarships on the portal close on 31 December 2026. Some have already closed. | 2026-27 ஆண்டுக்கு, இணையதளத்தில் உள்ள பல உதவித்தொகைகள் 31 டிசம்பர் 2026 அன்று முடிவடைகின்றன. சில ஏற்கெனவே முடிந்துவிட்டன. | needs human check |
| The 2026-27 dates have probably passed. The portal opened on 1 June in 2026, so check it for the new dates. | 2026-27 ஆண்டுக்கான தேதிகள் முடிந்திருக்கலாம். 2026-இல் இணையதளம் ஜூன் 1 அன்று திறந்தது. எனவே புதிய தேதிகளை அங்கே பாருங்கள். | needs human check |
| Scholarships are only for students. A parent can choose education as the need for a child. | உதவித்தொகைகள் மாணவர்களுக்கு மட்டுமே. பெற்றோர் தங்கள் குழந்தைக்காகக் கல்வியைத் தேவையாகத் தேர்ந்தெடுக்கலாம். | needs human check |
| ₹8 lakh is the highest family income limit we found in the scholarship rules we read. | நாங்கள் படித்த உதவித்தொகை விதிகளில், மிக உயர்ந்த குடும்ப வருமான வரம்பு ₹8 லட்சம். | needs human check |
| Pradhan Mantri Kaushal Vikas Yojana 4.0 | பிரதம மந்திரி கௌஷல் விகாஸ் யோஜனா 4.0 | needs human check |
| Skill training | திறன் பயிற்சி | needs human check |
| Free short training for a job skill, with a certificate. Courses usually last 300 to 600 hours. | ஒரு வேலைத் திறனுக்கான இலவசக் குறுகிய காலப் பயிற்சி, சான்றிதழுடன். பயிற்சி பொதுவாக 300 முதல் 600 மணி நேரம் இருக்கும். | needs human check |
| Young people who have left school or college, or are out of work, and want to learn a job skill. | பள்ளி அல்லது கல்லூரிப் படிப்பை விட்டவர்கள், அல்லது வேலை இல்லாதவர்களில், ஒரு வேலைத் திறனைக் கற்க விரும்பும் இளைஞர்கள். | needs human check |
| Age 15 to 45 for the short training courses. | குறுகிய காலப் பயிற்சிக்கு வயது 15 முதல் 45 வரை. | needs human check |
| Age 18 to 59 to get a certificate for a skill you already have (called Recognition of Prior Learning). | ஏற்கெனவே உள்ள திறனுக்குச் சான்றிதழ் பெற வயது 18 முதல் 59 வரை (இது முன்கற்றல் அங்கீகாரம் எனப்படும்). | needs human check |
| Indian citizen with a valid Aadhaar. | செல்லுபடியாகும் ஆதார் உள்ள இந்தியக் குடிமக்கள். | needs human check |
| You meet the entry rule of the course you choose, for example a school class passed. | நீங்கள் தேர்ந்தெடுக்கும் பயிற்சியின் சேர்க்கை விதியைப் பூர்த்தி செய்ய வேண்டும். எடுத்துக்காட்டாக, குறிப்பிட்ட வகுப்புத் தேர்ச்சி. | needs human check |
| People aged 60 or above. | 60 வயது அல்லது அதற்கு மேற்பட்டவர்கள். | needs human check |
| A certificate does not promise a job. | சான்றிதழ் வேலை கிடைக்கும் என்று உறுதி அளிக்காது. | needs human check |
| School or college certificate, if the course asks for one | பள்ளி அல்லது கல்லூரிச் சான்றிதழ், பயிற்சிக்குத் தேவைப்பட்டால் | needs human check |
| This phase (4.0) was still running on 24 December 2026, but it may end soon. Ask the training centre if new courses are open before you travel. | இந்தக் கட்டம் (4.0) 24 டிசம்பர் 2026 அன்றும் நடைமுறையில் இருந்தது, ஆனால் விரைவில் முடியலாம். பயணம் செய்யும் முன், புதிய பயிற்சிகள் உள்ளனவா என்று பயிற்சி மையத்தில் கேளுங்கள். | needs human check |
| This phase (4.0) may have ended. Check the official site for a new phase before you travel. | இந்தக் கட்டம் (4.0) முடிந்திருக்கலாம். பயணம் செய்யும் முன், புதிய கட்டம் உள்ளதா என்று அதிகாரப்பூர்வ இணையதளத்தில் பாருங்கள். | needs human check |
| Short training is for ages 15 to 45, and skill certification for ages 18 to 59. | குறுகிய காலப் பயிற்சி 15 முதல் 45 வயது வரை. திறன் சான்றிதழ் 18 முதல் 59 வயது வரை. | needs human check |
| The scheme is for people who are out of work or want a job skill. | இத்திட்டம் வேலை இல்லாதவர்களுக்கும், ஒரு வேலைத் திறனைக் கற்க விரும்புபவர்களுக்கும் ஆனது. | needs human check |

### Tamil: Training and jobs: facts

| English | Tamil | Status |
|---|---|---|
| Apprenticeship (PM-NAPS) | தொழிற்பழகுநர் பயிற்சி (PM-NAPS) | needs human check |
| Learn a job at a real workplace and earn a monthly stipend while you learn. For ages 14 to 35. | உண்மையான பணியிடத்தில் ஒரு வேலையைக் கற்றுக்கொண்டே மாத உதவித்தொகை பெறலாம். 14 முதல் 35 வயது வரை. | needs human check |
| Jan Shikshan Sansthan (JSS) | ஜன் ஷிக்ஷன் சன்ஸ்தான் (JSS) | needs human check |
| Low-cost job training close to home, with flexible timings. Mainly for women, rural youth and low-income families. For ages 15 to 45. | வீட்டுக்கு அருகில், வசதியான நேரத்தில், குறைந்த கட்டணத்தில் வேலைப் பயிற்சி. முக்கியமாகப் பெண்கள், கிராமப்புற இளைஞர்கள், குறைந்த வருமானக் குடும்பங்களுக்கானது. 15 முதல் 45 வயது வரை. | needs human check |
| National Career Service (NCS) | தேசிய வேலைவாய்ப்புச் சேவை (NCS) | needs human check |
| A free government service for job search, career advice and job fairs. NCS never charges a fee, so do not pay anyone who asks for one. | வேலை தேடல், தொழில் ஆலோசனை, வேலைவாய்ப்பு முகாம்களுக்கான இலவச அரசுச் சேவை. NCS ஒருபோதும் கட்டணம் வாங்காது. எனவே பணம் கேட்பவர்களுக்குக் கொடுக்காதீர்கள். | needs human check |
| Krishi Vigyan Kendra (KVK) | கிரிஷி விக்யான் கேந்திரா (KVK) | needs human check |
| Farm science centres that train farmers in better farming methods. Ask your agriculture office where the nearest one is. | சிறந்த விவசாய முறைகளை விவசாயிகளுக்குக் கற்றுத்தரும் வேளாண் அறிவியல் மையங்கள். அருகில் உள்ள மையம் எங்கே என்று வேளாண் அலுவலகத்தில் கேளுங்கள். | needs human check |
| SWAYAM online courses | SWAYAM இணைய வகுப்புகள் | needs human check |
| Free online courses from Class 9 to post-graduation. The course is free, but the certificate exam has a fee. | 9-ஆம் வகுப்பு முதல் முதுகலைப் படிப்பு வரை இலவச இணைய வகுப்புகள். வகுப்பு இலவசம், ஆனால் சான்றிதழ் தேர்வுக்குக் கட்டணம் உண்டு. | needs human check |

## Hindi

### Hindi: On every screen

| English | Hindi | Status |
|---|---|---|
| Student project | विद्यार्थी प्रोजेक्ट | needs human check |
| This is a student project. It gives suggestions, not decisions. The official portal or a local officer confirms eligibility. | यह विद्यार्थियों का प्रोजेक्ट है। यह सिर्फ़ सुझाव देता है, फ़ैसला नहीं। पात्रता की पुष्टि आधिकारिक वेबसाइट या स्थानीय अधिकारी ही करते हैं। | needs human check |
| Not a government website. | यह सरकारी वेबसाइट नहीं है। | needs human check |
| Skip to main content | मुख्य भाग पर जाएँ | needs human check |
| opens in your browser | ब्राउज़र में खुलेगा | needs human check |
| Last verified: {date} | आख़िरी बार जाँचा गया: {date} | needs human check |
| Not yet verified | अभी जाँचा नहीं गया | needs human check |
| Ready to use without internet. | अब बिना इंटरनेट के भी चलेगा। | needs human check |
| Scheme Helper is opening … | Scheme Helper खुल रहा है … | needs human check |
| Nothing happens? Check your internet connection. Then tap “Try again”. | कुछ नहीं हो रहा? अपना इंटरनेट कनेक्शन जाँचें। फिर “दोबारा कोशिश करें” छुएँ। | needs human check |
| Try again | दोबारा कोशिश करें | needs human check |
| and | और | needs human check |
| January | जनवरी | needs human check |
| February | फ़रवरी | needs human check |
| March | मार्च | needs human check |
| April | अप्रैल | needs human check |
| May | मई | needs human check |
| June | जून | needs human check |
| July | जुलाई | needs human check |
| August | अगस्त | needs human check |
| September | सितंबर | needs human check |
| October | अक्टूबर | needs human check |
| November | नवंबर | needs human check |
| December | दिसंबर | needs human check |

### Hindi: Links and menus

| English | Hindi | Status |
|---|---|---|
| More pages | और पेज | needs human check |
| Language | भाषा | needs human check |
| Home | होम | needs human check |
| How it works | यह कैसे काम करता है | needs human check |
| Get help | मदद लें | needs human check |
| About | हमारे बारे में | needs human check |
| Back | पीछे | needs human check |
| Back to my results | मेरे सुझावों पर वापस जाएँ | needs human check |
| Start | शुरू करें | needs human check |

### Hindi: Delete button

| English | Hindi | Status |
|---|---|---|
| Delete my answers | मेरे जवाब मिटाएँ | needs human check |
| Your answers, ticks and feedback are deleted. Nothing is saved on this device. | आपके जवाब, टिक और राय मिटा दिए गए हैं। इस डिवाइस पर कुछ भी सेव नहीं है। | needs human check |

### Hindi: Welcome screen

| English | Hindi | Status |
|---|---|---|
| Find schemes your family can check | अपने परिवार के लिए सही योजनाएँ खोजें | needs human check |
| Answer five short questions. We suggest government schemes to check, say why, and list the papers to carry. | पाँच छोटे सवालों के जवाब दें। हम बताएँगे कि कौन-सी सरकारी योजनाएँ देखनी चाहिए, क्यों, और कौन-से काग़ज़ साथ ले जाने हैं। | needs human check |
| Choose your language | अपनी भाषा चुनें | needs human check |
| Your privacy | आपकी निजता | needs human check |
| We never ask for your name, phone number, address, Aadhaar or any ID number. | हम कभी आपका नाम, फ़ोन नंबर, पता, आधार या कोई पहचान नंबर नहीं पूछते। | needs human check |
| Your answers stay on this device. They are not sent to anyone. | आपके जवाब इसी डिवाइस पर रहते हैं। वे किसी को नहीं भेजे जाते। | needs human check |
| You can delete everything at any time. | आप कभी भी सब कुछ मिटा सकते हैं। | needs human check |
| I agree, start | मैं सहमत हूँ, शुरू करें | needs human check |
| Continue | जारी रखें | needs human check |
| No, thanks | नहीं, धन्यवाद | needs human check |
| That is fine. We will not ask you anything. You can still read about the schemes on their official websites, or ask a volunteer or your local office. | कोई बात नहीं। हम आपसे कुछ नहीं पूछेंगे। आप योजनाओं के बारे में उनकी आधिकारिक वेबसाइट पर पढ़ सकते हैं, या किसी स्वयंसेवक या स्थानीय दफ़्तर से पूछ सकते हैं। | needs human check |

### Hindi: Remember switch

| English | Hindi | Status |
|---|---|---|
| Remember on this device | इस डिवाइस पर याद रखें | needs human check |
| Leave this off if other people use this device. When it is off, your answers disappear when you close the page. | अगर दूसरे लोग भी यह डिवाइस इस्तेमाल करते हैं, तो इसे बंद रखें। बंद रहने पर, पेज बंद करते ही आपके जवाब मिट जाते हैं। | needs human check |

### Hindi: Questions

| English | Hindi | Status |
|---|---|---|
| Question {n} of {total} | सवाल {n} / {total} | needs human check |
| You can skip this one. | आप यह सवाल छोड़ सकते हैं। | needs human check |
| Skip | छोड़ें | needs human check |
| your answer now | अभी आपका जवाब | needs human check |
| Hello! There are no wrong answers. | नमस्ते! यहाँ कोई जवाब ग़लत नहीं है। | needs human check |
| You said: | आपने कहा: | needs human check |
| Which age group are you in? | आपकी उम्र कितनी है? | needs human check |
| What work do you do? | आपका काम क्या है? | needs human check |
| About how much does your whole family earn in a year? | आपके पूरे परिवार की साल भर की कमाई लगभग कितनी है? | needs human check |
| What do you need help with most? | आपको सबसे ज़्यादा किस चीज़ में मदद चाहिए? | needs human check |
| Do you live in a village or in a town? | आपका घर गाँव में है या शहर में? | needs human check |

### Hindi: Results

| English | Hindi | Status |
|---|---|---|
| Your suggestions | आपके लिए सुझाव | needs human check |
| Suggested for you | आपके लिए सुझाई गई योजनाएँ | needs human check |
| Chosen by the AI and passed by the rule check. The best match comes first. | इन्हें AI ने चुना है और ये नियमों की जाँच में भी सही निकलीं। सबसे अच्छा मेल सबसे ऊपर है। | needs human check |
| Also worth checking | इन्हें भी देख सकते हैं | needs human check |
| These come from the scheme rules, not from the AI. | ये योजना के नियमों से आई हैं, AI से नहीं। | needs human check |
| Suggested because {reasons}. | सुझाव का कारण: {reasons}। | needs human check |
| The basic rules fit because {reasons}. | बुनियादी नियम मेल खाने का कारण: {reasons}। | needs human check |
| See details of {scheme} | {scheme} की जानकारी देखें | needs human check |
| See details | जानकारी देखें | needs human check |
| None of our four schemes helps with housing, so we will not force a match. Please ask your panchayat, municipal office or a volunteer about housing help. | हमारी चार योजनाओं में से कोई भी घर के लिए मदद नहीं देती, इसलिए हम ज़बरदस्ती कोई योजना नहीं दिखाएँगे। घर की मदद के बारे में अपनी पंचायत, नगरपालिका दफ़्तर या किसी स्वयंसेवक से पूछें। | needs human check |
| The AI did not find a clear match, but the basic rules of the scheme below fit your answers. Please check it. | AI को कोई साफ़ मेल नहीं मिला, लेकिन नीचे दी गई योजना के बुनियादी नियम आपके जवाबों से मेल खाते हैं। इसे ज़रूर देखें। | needs human check |
| We are sorry, none of our four schemes clearly fits your answers. This does not mean there is no help for you. A volunteer or your local office may know other schemes. | माफ़ कीजिए, हमारी चार योजनाओं में से कोई भी आपके जवाबों से साफ़ मेल नहीं खाती। इसका मतलब यह नहीं कि आपके लिए कोई मदद नहीं है। किसी स्वयंसेवक या स्थानीय दफ़्तर को दूसरी योजनाएँ पता हो सकती हैं। | needs human check |
| Your answers | आपके जवाब | needs human check |
| Change | बदलें | needs human check |
| What next? | आगे क्या करें? | needs human check |
| Training and job pathways | ट्रेनिंग और नौकरी के रास्ते | needs human check |
| Get help from a volunteer | स्वयंसेवक से मदद लें | needs human check |
| See how the AI decided | देखें कि AI ने कैसे तय किया | needs human check |
| Tell us if this helped | बताएँ कि इससे मदद मिली या नहीं | needs human check |

### Hindi: Scheme details: headings

| English | Hindi | Status |
|---|---|---|
| What you get | आपको क्या मिलेगा | needs human check |
| Who it is for | यह किसके लिए है | needs human check |
| Basic conditions | बुनियादी शर्तें | needs human check |
| Who may not get it, and limits | किसे शायद न मिले, और सीमाएँ | needs human check |
| Difficult words | कठिन शब्द | needs human check |
| Papers to carry | साथ ले जाने वाले काग़ज़ | needs human check |
| Tick what you already have. | जो आपके पास पहले से है, उस पर टिक करें। | needs human check |
| {done} of {total} ready | {total} में से {done} तैयार | needs human check |
| Official helpline | आधिकारिक हेल्पलाइन | needs human check |
| If you live in {state} | अगर आपका राज्य {state} है | needs human check |
| Open the official website | आधिकारिक वेबसाइट खोलें | needs human check |
| Where we checked these facts | हमने यह जानकारी यहाँ जाँची | needs human check |
| Status | अभी की स्थिति | needs human check |

### Hindi: Training and jobs: headings

| English | Hindi | Status |
|---|---|---|
| Options linked to your need: {need}. | आपकी ज़रूरत से जुड़े रास्ते: {need}। | needs human check |
| Answer the questions to see only the options for your need and age. | सिर्फ़ अपनी ज़रूरत और उम्र के रास्ते देखने के लिए, पहले सवालों के जवाब दें। | needs human check |
| Training does not solve this need directly. These options may help someone in your family to earn more. | ट्रेनिंग से यह ज़रूरत सीधे पूरी नहीं होती। लेकिन ये रास्ते आपके परिवार में किसी को ज़्यादा कमाने में मदद कर सकते हैं। | needs human check |
| We do not show live job openings. | हम अभी ख़ाली नौकरियों की सूची नहीं दिखाते। | needs human check |
| Open {name} | {name} खोलें | needs human check |
| Free helpline | मुफ़्त हेल्पलाइन | needs human check |
| We have no verified training option for this need and age. A volunteer or your local office can help. | इस ज़रूरत और उम्र के लिए हमारे पास जाँची हुई कोई ट्रेनिंग नहीं है। कोई स्वयंसेवक या स्थानीय दफ़्तर मदद कर सकता है। | needs human check |

### Hindi: Feedback

| English | Hindi | Status |
|---|---|---|
| Did this help you? | क्या इससे आपको मदद मिली? | needs human check |
| Yes, it helped | हाँ, मदद मिली | needs human check |
| No, not really | नहीं, ज़्यादा नहीं | needs human check |
| Thank you! We are glad it helped. | धन्यवाद! हमें ख़ुशी है कि मदद मिली। | needs human check |
| Thank you for telling us. A volunteer may be able to help you better. | बताने के लिए धन्यवाद। कोई स्वयंसेवक शायद आपकी बेहतर मदद कर सके। | needs human check |
| Your feedback stays on this device. Nobody else can see it, not even our team. | आपकी राय इसी डिवाइस पर रहती है। इसे कोई और नहीं देख सकता, हमारी टीम भी नहीं। | needs human check |

### Hindi: Help from a volunteer

| English | Hindi | Status |
|---|---|---|
| You can show this page to a volunteer, a teacher or an officer. They can help you check a scheme and fill in the form. | आप यह पेज किसी स्वयंसेवक, शिक्षक या अधिकारी को दिखा सकते हैं। वे योजना जाँचने और फ़ॉर्म भरने में मदद कर सकते हैं। | needs human check |
| Where to ask | कहाँ पूछें | needs human check |
| A teacher or a volunteer you trust | कोई शिक्षक या स्वयंसेवक जिन पर आपको भरोसा हो | needs human check |
| Your panchayat, municipal or ward office | आपकी पंचायत, नगरपालिका या वार्ड का दफ़्तर | needs human check |
| A Common Service Centre (CSC). They may charge a small fee, so ask first | कॉमन सर्विस सेंटर (CSC)। वहाँ थोड़ी फ़ीस लग सकती है, इसलिए पहले पूछ लें | needs human check |
| For health cover: a hospital that is part of PM-JAY | स्वास्थ्य बीमा के लिए: PM-JAY से जुड़ा कोई अस्पताल | needs human check |
| What to carry | साथ क्या ले जाएँ | needs human check |
| For the schemes on your results page: | आपके सुझावों वाली योजनाओं के लिए: | needs human check |
| Answer the questions first to see the exact papers for your schemes. Most schemes ask for Aadhaar and bank account details. | अपनी योजनाओं के सही काग़ज़ देखने के लिए पहले सवालों के जवाब दें। ज़्यादातर योजनाओं में आधार और बैंक खाते की जानकारी माँगी जाती है। | needs human check |
| What to ask | क्या पूछें | needs human check |
| Is this scheme open now, and what is the last date? | क्या यह योजना अभी चालू है? आख़िरी तारीख़ क्या है? | needs human check |
| Does my family meet all the conditions? | क्या मेरा परिवार सभी शर्तें पूरी करता है? | needs human check |
| Which papers are missing, and where do I get them? | कौन-से काग़ज़ कम हैं? वे कहाँ से मिलेंगे? | needs human check |
| Is there any fee? Can I get a receipt or an application number? | क्या कोई फ़ीस है? क्या रसीद या आवेदन नंबर मिलेगा? | needs human check |
| Official helplines | आधिकारिक हेल्पलाइन | needs human check |
| We checked these numbers on official websites. | हमने ये नंबर आधिकारिक वेबसाइटों पर जाँचे हैं। | needs human check |
| Stay safe | सुरक्षित रहें | needs human check |
| Never share a one-time password (OTP), a PIN or a bank password with a caller. | फ़ोन करने वाले किसी भी व्यक्ति को वन-टाइम पासवर्ड (OTP), PIN या बैंक का पासवर्ड कभी न बताएँ। | needs human check |

### Hindi: How it works

| English | Hindi | Status |
|---|---|---|
| The problem | समस्या | needs human check |
| Many families do not know which government schemes they can apply for. The rules are long, and the information is on many different websites. | कई परिवारों को पता नहीं होता कि वे किन सरकारी योजनाओं के लिए आवेदन कर सकते हैं। नियम लंबे हैं और जानकारी अलग-अलग वेबसाइटों पर बिखरी है। | needs human check |
| How the AI decided | AI ने कैसे तय किया | needs human check |
| Our AI is a decision tree. It is like a flowchart: it asks one yes-or-no question at a time until it reaches an end point. | हमारा AI एक डिसीज़न ट्री (decision tree) है। यह फ़्लोचार्ट जैसा है: यह एक-एक करके हाँ या नहीं वाले सवाल पूछता है, जब तक आख़िरी बिंदु न आ जाए। | needs human check |
| You have not answered the questions yet, so this is an example: a farmer in a village with a low income who needs help with farming. | आपने अभी सवालों के जवाब नहीं दिए हैं, इसलिए यह एक उदाहरण है: गाँव का एक किसान, जिसकी कमाई कम है और जिसे खेती में मदद चाहिए। | needs human check |
| This is the real path for your own answers. | यह आपके अपने जवाबों का असली रास्ता है। | needs human check |
| Yes | हाँ | needs human check |
| No | नहीं | needs human check |
| End point | आख़िरी बिंदु | needs human check |
| The tree learned from made-up families. In training, {samples} of them reached this same end point. This is how they were labelled: | इस ट्री ने काल्पनिक परिवारों से सीखा है। सीखते समय उनमें से {samples} परिवार इसी आख़िरी बिंदु पर पहुँचे। उन पर ये लेबल लगे थे: | needs human check |
| This is not your chance of getting the scheme. | ये अंक यह नहीं बताते कि आपको योजना मिलने की कितनी संभावना है। | needs human check |
| No clear match | कोई साफ़ मेल नहीं | needs human check |
| Then the rule check | फिर नियमों की जाँच | needs human check |
| The rules are checked after the AI. A scheme that clearly does not fit is removed, even if the AI picked it. | नियम AI के बाद जाँचे जाते हैं। जो योजना साफ़ तौर पर मेल नहीं खाती, वह हटा दी जाती है, चाहे AI ने उसे चुना हो। | needs human check |
| Fits the rules | नियमों से मेल खाती है | needs human check |
| Does not fit | मेल नहीं खाती | needs human check |
| The rule check removed this AI suggestion | नियमों की जाँच ने AI का यह सुझाव हटा दिया | needs human check |
| The real test score | टेस्ट का असली स्कोर | needs human check |
| The tree gave the expected label for {score} of {tested} made-up families that it had never seen before. | ट्री ने {tested} ऐसे काल्पनिक परिवारों में से, जिन्हें उसने पहले कभी नहीं देखा था, {score} के लिए सही लेबल बताया। | needs human check |
| We changed {noise} of the {profiles} labels to wrong ones on purpose, because real data has mistakes too. So a perfect score is not possible. | हमने {profiles} में से {noise} लेबल जान-बूझकर ग़लत कर दिए, क्योंकि असली डेटा में भी ग़लतियाँ होती हैं। इसलिए पूरा स्कोर मिलना संभव नहीं है। | needs human check |
| Is it fair to different groups? | क्या यह सभी समूहों के लिए बराबर काम करता है? | needs human check |
| Gender is never given to the AI. We use it only to check that the score is similar for everyone. | AI को लिंग (gender) कभी नहीं बताया जाता। हम इसे सिर्फ़ यह जाँचने के लिए इस्तेमाल करते हैं कि स्कोर सबके लिए लगभग एक जैसा है। | needs human check |
| Families tested | जाँचे गए परिवार | needs human check |
| Women | महिलाएँ | needs human check |
| Men | पुरुष | needs human check |
| Other gender | अन्य लिंग | needs human check |
| Village | गाँव | needs human check |
| Town or city | शहर | needs human check |
| Place skipped | जगह नहीं बताई | needs human check |
| The limits | सीमाएँ | needs human check |
| The AI learned from made-up families, not real ones. The score shows it learned our rules well. It does not prove that the advice is right for every real family. | AI ने काल्पनिक परिवारों से सीखा है, असली परिवारों से नहीं। स्कोर दिखाता है कि उसने हमारे नियम अच्छी तरह सीखे। इससे यह साबित नहीं होता कि सलाह हर असली परिवार के लिए सही है। | needs human check |
| It knows only four schemes. There are many more. | इसे सिर्फ़ चार योजनाएँ पता हैं। योजनाएँ और भी बहुत हैं। | needs human check |
| It asks only five questions, so it cannot check every condition. | यह सिर्फ़ पाँच सवाल पूछता है, इसलिए हर शर्त नहीं जाँच सकता। | needs human check |
| Scheme rules change. Always check the official website. | योजनाओं के नियम बदलते हैं। हमेशा आधिकारिक वेबसाइट देखें। | needs human check |

### Hindi: About

| English | Hindi | Status |
|---|---|---|
| About this project | इस प्रोजेक्ट के बारे में | needs human check |
| An AI Approach to Poverty Reduction | ग़रीबी कम करने का एक AI तरीक़ा | needs human check |
| A Class XII Artificial Intelligence practical project. | कक्षा XII के आर्टिफ़िशियल इंटेलिजेंस विषय का प्रैक्टिकल प्रोजेक्ट। | needs human check |
| School | स्कूल | needs human check |
| Maharishi Vidya Mandir, Avadi | महर्षि विद्या मंदिर, आवडी | needs human check |
| Class | कक्षा | needs human check |
| Guided by | मार्गदर्शक | needs human check |
| Team | टीम | needs human check |
| Scheme Helper is made by students. It is not linked to the Government of India or to any scheme. | Scheme Helper विद्यार्थियों ने बनाया है। इसका भारत सरकार या किसी योजना से कोई संबंध नहीं है। | needs human check |

### Hindi: Home page

| English | Hindi | Status |
|---|---|---|
| Your family may be able to get help. Find out what to check. | आपके परिवार को मदद मिल सकती है। जानिए कि क्या देखना चाहिए। | needs human check |
| Five easy questions. No name, no login, no fee. Scheme Helper suggests government schemes, says why, and lists the papers to carry. | पाँच आसान सवाल। न नाम, न लॉगिन, न फ़ीस। Scheme Helper सरकारी योजनाएँ सुझाता है, कारण बताता है और ज़रूरी काग़ज़ों की सूची देता है। | needs human check |
| Example of a chat | बातचीत का उदाहरण | needs human check |
| Farming | खेती | needs human check |
| You could check PM-KISAN. | आप PM-KISAN देख सकते हैं। | needs human check |
| Suggested because you work in farming and you need help with farming. | सुझाव का कारण: आपका काम खेती है और आपको खेती में मदद चाहिए। | needs human check |
| Poverty has fallen, but help must still reach each family | ग़रीबी घटी है, लेकिन मदद अब भी हर परिवार तक पहुँचनी चाहिए | needs human check |
| The share of people living in poverty fell between 2015-16 and 2019-21. Still, a family can only use a scheme if it knows about it, understands the rules and has the right papers. | 2015-16 और 2019-21 के बीच ग़रीबी में रहने वाले लोगों का हिस्सा घटा। फिर भी कोई परिवार किसी योजना का फ़ायदा तभी ले सकता है जब उसे योजना का पता हो, नियम समझ में आएँ और सही काग़ज़ हों। | needs human check |
| of people in India were living in poverty in {years} | भारत के लोग {years} में ग़रीबी में रह रहे थे | needs human check |
| This counts health, education and living conditions together (multidimensional poverty). | इसमें स्वास्थ्य, शिक्षा और रहन-सहन को एक साथ गिना जाता है (बहुआयामी ग़रीबी)। | needs human check |
| Source: NITI Aayog, in a PIB release of 17 July 2023 | स्रोत: नीति आयोग, 17 जुलाई 2023 की PIB विज्ञप्ति | needs human check |
| Answer | जवाब दें | needs human check |
| Tap your answers to five short questions. You can skip the last one. | पाँच छोटे सवालों के जवाब छूकर चुनें। आख़िरी सवाल छोड़ सकते हैं। | needs human check |
| See why | कारण देखें | needs human check |
| A small AI on your device suggests schemes, and a rule check removes wrong ones. | आपके डिवाइस पर चलने वाला छोटा AI योजनाएँ सुझाता है, और नियमों की जाँच ग़लत योजनाएँ हटा देती है। | needs human check |
| Check | पक्का करें | needs human check |
| Collect the papers and confirm on the official website or with a local officer. | काग़ज़ जमा करें और आधिकारिक वेबसाइट पर या स्थानीय अधिकारी से पुष्टि करें। | needs human check |
| The four schemes we cover | हमारी चार योजनाएँ | needs human check |
| What we promise | हमारे वादे | needs human check |
| No name, phone number, address, Aadhaar or ID number | नाम, फ़ोन नंबर, पता, आधार या पहचान नंबर नहीं | needs human check |
| No login, no ads and no tracking | न लॉगिन, न विज्ञापन, न ट्रैकिंग | needs human check |
| Your answers stay on your device | आपके जवाब आपके डिवाइस पर ही रहते हैं | needs human check |
| One button deletes everything | एक बटन सब कुछ मिटा देता है | needs human check |
| Install it like an app | इसे ऐप की तरह इंस्टॉल करें | needs human check |
| Once installed, it opens like an app and also works without internet. | इंस्टॉल करने के बाद यह ऐप की तरह खुलता है और बिना इंटरनेट के भी चलता है। | needs human check |
| Your device looks like: {device} | आपका डिवाइस: {device} | needs human check |
| Choose your device to see the steps. | तरीक़ा देखने के लिए अपना डिवाइस चुनें। | needs human check |
| Choose a device | डिवाइस चुनें | needs human check |
| iPhone or iPad | iPhone या iPad | needs human check |
| Open this website in Microsoft Edge or Google Chrome. | यह वेबसाइट Microsoft Edge या Google Chrome में खोलें। | needs human check |
| Click the install icon at the right end of the address bar. | एड्रेस बार के दाएँ सिरे पर इंस्टॉल के निशान पर क्लिक करें। | needs human check |
| Click “Install”. You can then open Scheme Helper from the Start menu. | “Install” पर क्लिक करें। इसके बाद Scheme Helper को Start मेन्यू से खोल सकते हैं। | needs human check |
| Open this website in Google Chrome. | यह वेबसाइट Google Chrome में खोलें। | needs human check |
| Tap the menu with three dots near the address bar. | एड्रेस बार के पास तीन बिंदुओं वाला मेन्यू छुएँ। | needs human check |
| Tap “Install and create shortcut”, then “Install”. Some phones say “Add to Home screen”. | “Install and create shortcut” छुएँ, फिर “Install” छुएँ। कुछ फ़ोन पर “Add to Home screen” लिखा होता है। | needs human check |
| Open this website in Safari. | यह वेबसाइट Safari में खोलें। | needs human check |
| Tap the “Share” button. If you do not see it, first tap the “Page Menu” or “More” button next to the address, then “Share”. | “Share” बटन छुएँ। अगर वह न दिखे, तो पहले पते के पास वाला “Page Menu” या “More” बटन छुएँ, फिर “Share” छुएँ। | needs human check |
| Scroll down and tap “Add to Home Screen”. If you do not see it, tap “View More” first. | नीचे जाकर “Add to Home Screen” छुएँ। अगर वह न दिखे, तो पहले “View More” छुएँ। | needs human check |
| Keep “Open as Web App” on, then tap “Add”. | “Open as Web App” चालू रखें, फिर “Add” छुएँ। | needs human check |

### Hindi: Reasons (they follow "Suggested because")

| English | Hindi | Status |
|---|---|---|
| you are under 18 | आपकी उम्र 18 साल से कम है | needs human check |
| you are 18 to 35 | आपकी उम्र 18 से 35 साल है | needs human check |
| you are 36 to 59 | आपकी उम्र 36 से 59 साल है | needs human check |
| you are 60 to 69 | आपकी उम्र 60 से 69 साल है | needs human check |
| you are 70 or above | आपकी उम्र 70 साल या उससे ज़्यादा है | needs human check |
| you work in farming | आपका काम खेती है | needs human check |
| you do daily-wage work | आपका काम दिहाड़ी मज़दूरी है | needs human check |
| you run a small business | आपका छोटा कारोबार है | needs human check |
| you are a student | आप विद्यार्थी हैं | needs human check |
| you are unemployed | आपके पास अभी काम नहीं है | needs human check |
| you do other work | आपका काम दूसरी तरह का है | needs human check |
| your family earns up to ₹1.2 lakh a year | आपके परिवार की कमाई साल में ₹1.2 लाख तक है | needs human check |
| your family earns ₹1.2 lakh to ₹2.5 lakh a year | आपके परिवार की कमाई साल में ₹1.2 लाख से ₹2.5 लाख है | needs human check |
| your family earns ₹2.5 lakh to ₹4.5 lakh a year | आपके परिवार की कमाई साल में ₹2.5 लाख से ₹4.5 लाख है | needs human check |
| your family earns ₹4.5 lakh to ₹8 lakh a year | आपके परिवार की कमाई साल में ₹4.5 लाख से ₹8 लाख है | needs human check |
| your family earns above ₹8 lakh a year | आपके परिवार की कमाई साल में ₹8 लाख से ज़्यादा है | needs human check |
| you need help with farming | आपको खेती में मदद चाहिए | needs human check |
| you need help with health | आपको इलाज में मदद चाहिए | needs human check |
| you need help with education | आपको पढ़ाई में मदद चाहिए | needs human check |
| you need help with finding work | आपको काम ढूँढने में मदद चाहिए | needs human check |
| you need help with housing | आपको घर के लिए मदद चाहिए | needs human check |
| you live in a village | आपका घर गाँव में है | needs human check |
| you live in a town or city | आपका घर शहर में है | needs human check |
| you skipped the village or town question | आपने गाँव या शहर वाला सवाल छोड़ दिया | needs human check |

### Hindi: Questions the decision tree asks

| English | Hindi | Status |
|---|---|---|
| Are you under 18? | क्या आपकी उम्र 18 साल से कम है? | needs human check |
| Are you 35 or younger? | क्या आपकी उम्र 35 साल या उससे कम है? | needs human check |
| Are you 59 or younger? | क्या आपकी उम्र 59 साल या उससे कम है? | needs human check |
| Are you 69 or younger? | क्या आपकी उम्र 69 साल या उससे कम है? | needs human check |
| Does your family earn ₹1.2 lakh a year or less? | क्या आपके परिवार की कमाई साल में ₹1.2 लाख या उससे कम है? | needs human check |
| Does your family earn ₹2.5 lakh a year or less? | क्या आपके परिवार की कमाई साल में ₹2.5 लाख या उससे कम है? | needs human check |
| Does your family earn ₹4.5 lakh a year or less? | क्या आपके परिवार की कमाई साल में ₹4.5 लाख या उससे कम है? | needs human check |
| Does your family earn ₹8 lakh a year or less? | क्या आपके परिवार की कमाई साल में ₹8 लाख या उससे कम है? | needs human check |
| Is your work farming? | क्या आपका काम खेती है? | needs human check |
| Is your work daily-wage work? | क्या आपका काम दिहाड़ी मज़दूरी है? | needs human check |
| Do you run a small business? | क्या आपका छोटा कारोबार है? | needs human check |
| Are you a student? | क्या आप विद्यार्थी हैं? | needs human check |
| Are you unemployed? | क्या आपके पास अभी काम नहीं है? | needs human check |
| Did you choose “Other” as your work? | क्या आपने काम के लिए “अन्य” चुना? | needs human check |
| Is farming your main need? | क्या खेती आपकी मुख्य ज़रूरत है? | needs human check |
| Is health your main need? | क्या इलाज आपकी मुख्य ज़रूरत है? | needs human check |
| Is education your main need? | क्या पढ़ाई आपकी मुख्य ज़रूरत है? | needs human check |
| Is employment your main need? | क्या रोज़गार आपकी मुख्य ज़रूरत है? | needs human check |
| Is housing your main need? | क्या घर आपकी मुख्य ज़रूरत है? | needs human check |
| Do you live in a village? | क्या आपका घर गाँव में है? | needs human check |
| Do you live in a town or city? | क्या आपका घर शहर में है? | needs human check |
| Did you skip the village or town question? | क्या आपने गाँव या शहर वाला सवाल छोड़ दिया? | needs human check |

### Hindi: Difficult words explained

| English | Hindi | Status |
|---|---|---|
| An electronic identity check using Aadhaar, usually with a one-time password or a fingerprint. | आधार से होने वाली इलेक्ट्रॉनिक पहचान जाँच। यह आम तौर पर वन-टाइम पासवर्ड (OTP) या उँगली के निशान से होती है। | needs human check |
| Land record | ज़मीन का रिकॉर्ड | needs human check |
| The government paper that shows who owns the land. In Tamil Nadu it is called a patta. | वह सरकारी काग़ज़ जो बताता है कि ज़मीन किसकी है। तमिलनाडु में इसे पट्टा कहते हैं। | needs human check |
| Farmer ID | Farmer ID (किसान पहचान नंबर) | needs human check |
| A digital number for a farmer, linked to the land record. | किसान का डिजिटल नंबर, जो ज़मीन के रिकॉर्ड से जुड़ा होता है। | needs human check |
| The 11-character code of your bank branch. It is printed in your passbook. | आपकी बैंक शाखा का 11 अक्षरों का कोड। यह आपकी पासबुक में छपा होता है। | needs human check |
| Tenant farmer | बटाईदार या किराये पर खेती करने वाले किसान | needs human check |
| Someone who farms land that belongs to another person. | जो किसी दूसरे की ज़मीन पर खेती करते हैं। | needs human check |
| Class IV, Group D and multi-tasking staff | Class IV, Group D और मल्टी-टास्किंग स्टाफ़ | needs human check |
| Support staff in government offices, such as office helpers. | सरकारी दफ़्तरों के सहायक कर्मचारी, जैसे दफ़्तर के सहायक। | needs human check |
| ASHA worker | आशा (ASHA) कार्यकर्ता | needs human check |
| A trained health volunteer in the village or town. | गाँव या शहर की प्रशिक्षित स्वास्थ्य स्वयंसेवक। | needs human check |
| Anganwadi | आँगनवाड़ी | needs human check |
| A government centre that cares for young children and mothers. | छोटे बच्चों और माँओं की देखभाल करने वाला सरकारी केंद्र। | needs human check |
| The health scheme for central government employees and pensioners. | केंद्र सरकार के कर्मचारियों और पेंशन पाने वालों की स्वास्थ्य योजना। | needs human check |
| Income certificate | आय प्रमाण पत्र | needs human check |
| A government paper that states your family's yearly income. | वह सरकारी काग़ज़ जिसमें आपके परिवार की सालाना कमाई लिखी होती है। | needs human check |
| Studies after Class 10. | कक्षा 10 के बाद की पढ़ाई। | needs human check |
| OBC, EBC and DNT | OBC, EBC और DNT | needs human check |
| Other Backward Classes, Economically Backward Classes and De-notified Tribes. These are groups named by the government. | अन्य पिछड़ा वर्ग, आर्थिक रूप से पिछड़ा वर्ग और विमुक्त जनजातियाँ। ये सरकार के बताए हुए समूह हैं। | needs human check |
| Merit scholarship | Merit (योग्यता) छात्रवृत्ति | needs human check |
| A scholarship given for good marks or a good test result. | अच्छे अंकों या परीक्षा के अच्छे नतीजे पर मिलने वाली छात्रवृत्ति। | needs human check |
| Welfare scholarship | Welfare (कल्याण) छात्रवृत्ति | needs human check |
| A scholarship for students from certain groups or low-income families. | कुछ ख़ास समूहों या कम कमाई वाले परिवारों के विद्यार्थियों के लिए छात्रवृत्ति। | needs human check |
| Recognition of Prior Learning | पहले से सीखे हुनर की मान्यता (Recognition of Prior Learning) | needs human check |
| A test and a certificate for a skill you already learned at work or at home. | जो हुनर आपने काम पर या घर पर पहले ही सीखा है, उसकी परीक्षा और प्रमाण पत्र। | needs human check |
| Entry rule | प्रवेश नियम | needs human check |
| What you need before you can join a course, such as passing Class 8. | कोर्स में शामिल होने से पहले क्या ज़रूरी है, जैसे कक्षा 8 पास होना। | needs human check |

### Hindi: Answers to tap

| English | Hindi | Status |
|---|---|---|
| Under 18 | 18 साल से कम | needs human check |
| 18 to 35 | 18 से 35 | needs human check |
| 36 to 59 | 36 से 59 | needs human check |
| 60 to 69 | 60 से 69 | needs human check |
| 70 or above | 70 या उससे ज़्यादा | needs human check |
| Daily-wage work | दिहाड़ी मज़दूरी | needs human check |
| Small business | छोटा कारोबार | needs human check |
| Student | विद्यार्थी | needs human check |
| Unemployed | काम नहीं है | needs human check |
| Other | अन्य | needs human check |
| Up to ₹1.2 lakh a year | साल में ₹1.2 लाख तक | needs human check |
| about ₹10,000 a month or less | महीने में लगभग ₹10,000 या कम | needs human check |
| ₹1.2 lakh to ₹2.5 lakh a year | साल में ₹1.2 लाख से ₹2.5 लाख | needs human check |
| about ₹10,000 to ₹21,000 a month | महीने में लगभग ₹10,000 से ₹21,000 | needs human check |
| ₹2.5 lakh to ₹4.5 lakh a year | साल में ₹2.5 लाख से ₹4.5 लाख | needs human check |
| about ₹21,000 to ₹37,500 a month | महीने में लगभग ₹21,000 से ₹37,500 | needs human check |
| ₹4.5 lakh to ₹8 lakh a year | साल में ₹4.5 लाख से ₹8 लाख | needs human check |
| about ₹37,500 to ₹67,000 a month | महीने में लगभग ₹37,500 से ₹67,000 | needs human check |
| Above ₹8 lakh a year | साल में ₹8 लाख से ज़्यादा | needs human check |
| more than about ₹67,000 a month | महीने में लगभग ₹67,000 से ज़्यादा | needs human check |
| Health | इलाज | needs human check |
| Education | पढ़ाई | needs human check |
| Employment | रोज़गार | needs human check |
| Housing | घर | needs human check |
| Rural (village) | गाँव | needs human check |
| Urban (town or city) | शहर | needs human check |
| Skipped | छोड़ दिया | needs human check |

### Hindi: Scheme facts (most important to check)

| English | Hindi | Status |
|---|---|---|
| Pradhan Mantri Kisan Samman Nidhi | प्रधानमंत्री किसान सम्मान निधि | needs human check |
| Income support | आय में मदद | needs human check |
| ₹6,000 a year for the family, paid into the bank in three parts of ₹2,000. | परिवार को साल में ₹6,000। यह ₹2,000 की तीन किस्तों में बैंक खाते में आता है। | needs human check |
| Farming families who own farm land in their own name. | वे किसान परिवार जिनके अपने नाम पर खेती की ज़मीन है। | needs human check |
| The family owns land that is used for farming, and the land record is in the applicant's own name. | परिवार के पास अपनी ज़मीन हो जिस पर खेती होती हो, और ज़मीन का रिकॉर्ड आवेदन करने वाले के अपने नाम पर हो। | needs human check |
| 'Family' means husband, wife and children under 18. One family gets one payment. | 'परिवार' का मतलब है पति, पत्नी और 18 साल से कम उम्र के बच्चे। एक परिवार को एक ही लाभ मिलता है। | needs human check |
| Village and town land both count, if it is really being farmed. | गाँव और शहर, दोनों की ज़मीन मानी जाती है, अगर उस पर सच में खेती हो रही हो। | needs human check |
| e-KYC (an Aadhaar identity check) must be completed. | e-KYC (आधार से पहचान की जाँच) पूरी होनी चाहिए। | needs human check |
| Tenant farmers and farm workers who do not own the land. | बटाईदार, किराये पर खेती करने वाले किसान और खेत मज़दूर, जिनकी अपनी ज़मीन नहीं है। | needs human check |
| Families where someone paid income tax in the last assessment year. | वे परिवार जिनमें किसी ने पिछले निर्धारण वर्ष में आयकर दिया हो। | needs human check |
| Families with a serving or retired government employee, except Class IV, Group D and multi-tasking staff. | वे परिवार जिनमें कोई सरकारी कर्मचारी है या सेवानिवृत्त हुआ है। Class IV, Group D और मल्टी-टास्किंग स्टाफ़ को छूट है। | needs human check |
| Families with a pensioner who gets ₹10,000 or more a month, with the same exceptions. | वे परिवार जिनमें किसी को महीने में ₹10,000 या उससे ज़्यादा पेंशन मिलती है। ऊपर बताई गई छूट यहाँ भी लागू है। | needs human check |
| Families of practising doctors, engineers, lawyers, chartered accountants and architects. | पेशे से काम कर रहे डॉक्टर, इंजीनियर, वकील, चार्टर्ड अकाउंटेंट और आर्किटेक्ट के परिवार। | needs human check |
| Land bought or received after 1 February 2019, unless it was inherited after a death. | 1 फ़रवरी 2019 के बाद ख़रीदी या मिली ज़मीन। किसी की मृत्यु के बाद विरासत में मिली ज़मीन को छूट है। | needs human check |
| Aadhaar card | आधार कार्ड | needs human check |
| Bank account details (account number and IFSC), with the account linked to Aadhaar | बैंक खाते की जानकारी (खाता नंबर और IFSC)। खाता आधार से जुड़ा होना चाहिए | needs human check |
| Land record in your own name | आपके अपने नाम पर ज़मीन का रिकॉर्ड | needs human check |
| Farmer ID, needed for new applicants in many states. Ask if yours is one of them | Farmer ID (किसान पहचान नंबर)। कई राज्यों में नए आवेदन के लिए यह ज़रूरी है। पूछें कि आपके राज्य में चाहिए या नहीं | needs human check |
| Mobile number (helpful, not compulsory) | मोबाइल नंबर (हो तो अच्छा, ज़रूरी नहीं) | needs human check |
| Farmer helpline | किसान हेल्पलाइन | needs human check |
| The Cabinet has continued the scheme up to 2030-31. | केंद्रीय मंत्रिमंडल ने इस योजना को 2030-31 तक जारी रखा है। | needs human check |
| The scheme is only for farming families. | यह योजना सिर्फ़ किसान परिवारों के लिए है। | needs human check |
| Ayushman Bharat PM-JAY | आयुष्मान भारत PM-JAY | needs human check |
| Ayushman Bharat Pradhan Mantri Jan Arogya Yojana | आयुष्मान भारत प्रधानमंत्री जन आरोग्य योजना | needs human check |
| Health cover | स्वास्थ्य बीमा | needs human check |
| Free hospital treatment up to ₹5 lakh a year for the family, at hospitals that are part of the scheme. | परिवार के लिए साल में ₹5 लाख तक अस्पताल में मुफ़्त इलाज, योजना से जुड़े अस्पतालों में। | needs human check |
| Low-income families on the government's list, and everyone aged 70 or above. | सरकार की सूची में शामिल कम कमाई वाले परिवार, और 70 साल या उससे ज़्यादा उम्र के सभी लोग। | needs human check |
| Aged 70 or above: you can get the card whatever your income is. | 70 साल या उससे ज़्यादा उम्र: आपकी कमाई कितनी भी हो, कार्ड मिल सकता है। | needs human check |
| Below 70: your family must be on the official list. It is based on a 2011 survey of living conditions and type of work, plus families added later. | 70 साल से कम उम्र: आपका परिवार आधिकारिक सूची में होना चाहिए। यह सूची रहन-सहन और काम के बारे में 2011 के सर्वे से बनी है। बाद में कुछ और परिवार भी जोड़े गए। | needs human check |
| Families of ASHA and Anganwadi workers and helpers are also covered. | आशा और आँगनवाड़ी कार्यकर्ताओं और सहायिकाओं के परिवार भी शामिल हैं। | needs human check |
| Aadhaar e-KYC (an identity check) is needed to get the card. | कार्ड पाने के लिए आधार e-KYC (पहचान की जाँच) ज़रूरी है। | needs human check |
| Low income alone is not enough below age 70. If the family is not on the list, the card is not given. | 70 साल से कम उम्र में सिर्फ़ कम कमाई होना काफ़ी नहीं है। अगर परिवार सूची में नहीं है, तो कार्ड नहीं मिलता। | needs human check |
| Treatment is free only at hospitals that have joined the scheme. | इलाज सिर्फ़ योजना से जुड़े अस्पतालों में मुफ़्त है। | needs human check |
| People aged 70 or above with another government health scheme such as CGHS must choose one. The choice cannot be changed back. | 70 साल या उससे ज़्यादा उम्र के जिन लोगों के पास CGHS जैसी कोई दूसरी सरकारी स्वास्थ्य योजना है, उन्हें एक ही चुननी होगी। यह चुनाव बाद में बदला नहीं जा सकता। | needs human check |
| Aadhaar card. For people aged 70 or above, this is the only document needed | आधार कार्ड। 70 साल या उससे ज़्यादा उम्र के लोगों के लिए बस यही एक काग़ज़ काफ़ी है | needs human check |
| The mobile phone linked to your Aadhaar, for the one-time password | आधार से जुड़ा मोबाइल फ़ोन, वन-टाइम पासवर्ड (OTP) के लिए | needs human check |
| Tamil Nadu | तमिलनाडु | needs human check |
| Tamil Nadu also has the Chief Minister's Comprehensive Health Insurance Scheme (CMCHIS). Its website says the family income must be below ₹1.2 lakh a year, and asks for an income certificate, the family ration card and Aadhaar. | तमिलनाडु में मुख्यमंत्री व्यापक स्वास्थ्य बीमा योजना (CMCHIS) भी है। उसकी वेबसाइट के अनुसार परिवार की कमाई साल में ₹1.2 लाख से कम होनी चाहिए। उसके लिए आय प्रमाण पत्र, परिवार का राशन कार्ड और आधार माँगा जाता है। | needs human check |
| PM-JAY helpline (free, 24 hours) | PM-JAY हेल्पलाइन (मुफ़्त, 24 घंटे) | needs human check |
| Cards are being issued now. | कार्ड अभी बनाए जा रहे हैं। | needs human check |
| People aged 70 or above qualify at any income (official). Below 70, the scheme is meant for poorer families, but there is no official income figure, so we use ₹2.5 lakh a year as our own cut-off. | 70 साल या उससे ज़्यादा उम्र के लोग किसी भी कमाई पर पात्र हैं (आधिकारिक नियम)। 70 से कम उम्र में यह योजना ग़रीब परिवारों के लिए है, लेकिन कमाई की कोई आधिकारिक सीमा नहीं है। इसलिए साल में ₹2.5 लाख की सीमा हमने ख़ुद रखी है। | needs human check |
| Scholarships | छात्रवृत्ति | needs human check |
| Scholarships on the National Scholarship Portal (NSP) | राष्ट्रीय छात्रवृत्ति पोर्टल (NSP) की छात्रवृत्तियाँ | needs human check |
| Education | शिक्षा | needs human check |
| Money for studies, paid into the student's bank account. For example, ₹12,000 a year for selected Class 9 to 12 students, or for the first three years of college. | पढ़ाई के लिए पैसे, जो विद्यार्थी के बैंक खाते में आते हैं। उदाहरण: चुने गए कक्षा 9 से 12 के विद्यार्थियों को, या कॉलेज के पहले तीन साल के लिए, साल में ₹12,000। | needs human check |
| School and college students from families below the income limit of each scholarship. | स्कूल और कॉलेज के वे विद्यार्थी जिनके परिवार की कमाई हर छात्रवृत्ति की तय सीमा से कम है। | needs human check |
| You are studying in a school, college or course that the scholarship accepts. | आप ऐसे स्कूल, कॉलेज या कोर्स में पढ़ रहे हों जिसे वह छात्रवृत्ति मानती है। | needs human check |
| Family income is below the scholarship's limit. Examples: ₹2.5 lakh (post-matric, OBC/EBC/DNT), ₹3.5 lakh (NMMSS, Class 9 to 12), ₹4.5 lakh (PM-USP, college), ₹8 lakh (AICTE Pragati, for girls in technical degree courses). | परिवार की कमाई छात्रवृत्ति की सीमा से कम हो। उदाहरण: ₹2.5 लाख (post-matric, OBC/EBC/DNT), ₹3.5 लाख (NMMSS, कक्षा 9 से 12), ₹4.5 लाख (PM-USP, कॉलेज), ₹8 लाख (AICTE Pragati, तकनीकी डिग्री कोर्स की लड़कियों के लिए)। | needs human check |
| Some scholarships also need good marks or a selection test. | कुछ छात्रवृत्तियों के लिए अच्छे अंक या चयन परीक्षा भी ज़रूरी है। | needs human check |
| You need a One Time Registration (OTR) number from the portal before applying. | आवेदन से पहले पोर्टल से वन टाइम रजिस्ट्रेशन (OTR) नंबर लेना होता है। | needs human check |
| You can take one merit scholarship at a time. You may also apply for welfare scholarships if you meet their rules. | एक समय में एक ही merit (योग्यता) छात्रवृत्ति ले सकते हैं। नियम पूरे करने पर welfare (कल्याण) छात्रवृत्तियों के लिए भी आवेदन कर सकते हैं। | needs human check |
| The PM-USP college scholarship does not cover distance, correspondence or diploma courses. | PM-USP कॉलेज छात्रवृत्ति दूरस्थ शिक्षा, पत्राचार या डिप्लोमा कोर्स के लिए नहीं है। | needs human check |
| Applications close on a fixed date. Each scholarship has its own last date. | आवेदन तय तारीख़ पर बंद हो जाते हैं। हर छात्रवृत्ति की अपनी आख़िरी तारीख़ होती है। | needs human check |
| Aadhaar number, or Aadhaar enrolment number | आधार नंबर, या आधार नामांकन नंबर | needs human check |
| A working mobile number, linked to Aadhaar | आधार से जुड़ा चालू मोबाइल नंबर | needs human check |
| Bank account in the student's name, linked to Aadhaar | विद्यार्थी के नाम पर बैंक खाता, जो आधार से जुड़ा हो | needs human check |
| Family income certificate | परिवार का आय प्रमाण पत्र | needs human check |
| Mark sheet of the last exam passed | पिछली पास की हुई परीक्षा की अंक सूची | needs human check |
| Caste or category certificate, only if it applies to you | जाति या वर्ग प्रमाण पत्र, सिर्फ़ अगर आप पर लागू हो | needs human check |
| Disability certificate, only if it applies to you | दिव्यांगता प्रमाण पत्र, सिर्फ़ अगर आप पर लागू हो | needs human check |
| NSP helpdesk (8 am to 8 pm, except government holidays) | NSP हेल्पडेस्क (सुबह 8 से रात 8 बजे तक, सरकारी छुट्टियों को छोड़कर) | needs human check |
| NSP helpdesk email | NSP हेल्पडेस्क ईमेल | needs human check |
| For 2026-27, many scholarships on the portal close on 31 December 2026. Some have already closed. | 2026-27 के लिए पोर्टल की कई छात्रवृत्तियाँ 31 दिसंबर 2026 को बंद हो रही हैं। कुछ पहले ही बंद हो चुकी हैं। | needs human check |
| The 2026-27 dates have probably passed. The portal opened on 1 June in 2026, so check it for the new dates. | 2026-27 की तारीख़ें शायद निकल चुकी हैं। 2026 में पोर्टल 1 जून को खुला था, इसलिए नई तारीख़ें वहीं देखें। | needs human check |
| Scholarships are only for students. A parent can choose education as the need for a child. | छात्रवृत्तियाँ सिर्फ़ विद्यार्थियों के लिए हैं। माता-पिता अपने बच्चे के लिए पढ़ाई को ज़रूरत चुन सकते हैं। | needs human check |
| ₹8 lakh is the highest family income limit we found in the scholarship rules we read. | हमने जो छात्रवृत्ति नियम पढ़े, उनमें परिवार की कमाई की सबसे ऊँची सीमा ₹8 लाख है। | needs human check |
| Pradhan Mantri Kaushal Vikas Yojana 4.0 | प्रधानमंत्री कौशल विकास योजना 4.0 | needs human check |
| Skill training | हुनर की ट्रेनिंग | needs human check |
| Free short training for a job skill, with a certificate. Courses usually last 300 to 600 hours. | किसी काम के हुनर की मुफ़्त छोटी ट्रेनिंग, प्रमाण पत्र के साथ। कोर्स आम तौर पर 300 से 600 घंटे के होते हैं। | needs human check |
| Young people who have left school or college, or are out of work, and want to learn a job skill. | वे युवा जिन्होंने स्कूल या कॉलेज छोड़ दिया है, या जिनके पास काम नहीं है, और जो कोई हुनर सीखना चाहते हैं। | needs human check |
| Age 15 to 45 for the short training courses. | छोटी ट्रेनिंग के लिए उम्र 15 से 45 साल। | needs human check |
| Age 18 to 59 to get a certificate for a skill you already have (called Recognition of Prior Learning). | पहले से आने वाले हुनर का प्रमाण पत्र पाने के लिए उम्र 18 से 59 साल (इसे पहले से सीखे हुनर की मान्यता कहते हैं)। | needs human check |
| Indian citizen with a valid Aadhaar. | भारतीय नागरिक, जिनके पास मान्य आधार हो। | needs human check |
| You meet the entry rule of the course you choose, for example a school class passed. | आप चुने हुए कोर्स का प्रवेश नियम पूरा करते हों, जैसे कोई कक्षा पास होना। | needs human check |
| People aged 60 or above. | 60 साल या उससे ज़्यादा उम्र के लोग। | needs human check |
| A certificate does not promise a job. | प्रमाण पत्र नौकरी मिलने का वादा नहीं है। | needs human check |
| School or college certificate, if the course asks for one | स्कूल या कॉलेज का प्रमाण पत्र, अगर कोर्स में माँगा जाए | needs human check |
| This phase (4.0) was still running on 24 December 2026, but it may end soon. Ask the training centre if new courses are open before you travel. | यह चरण (4.0) 24 दिसंबर 2026 को भी चल रहा था, लेकिन जल्द ख़त्म हो सकता है। जाने से पहले ट्रेनिंग सेंटर से पूछ लें कि नए कोर्स खुले हैं या नहीं। | needs human check |
| This phase (4.0) may have ended. Check the official site for a new phase before you travel. | यह चरण (4.0) शायद ख़त्म हो चुका है। जाने से पहले आधिकारिक वेबसाइट पर देखें कि नया चरण आया है या नहीं। | needs human check |
| Short training is for ages 15 to 45, and skill certification for ages 18 to 59. | छोटी ट्रेनिंग 15 से 45 साल की उम्र के लिए है, और हुनर का प्रमाण पत्र 18 से 59 साल के लिए। | needs human check |
| The scheme is for people who are out of work or want a job skill. | यह योजना उन लोगों के लिए है जिनके पास काम नहीं है या जो कोई हुनर सीखना चाहते हैं। | needs human check |

### Hindi: Training and jobs: facts

| English | Hindi | Status |
|---|---|---|
| Apprenticeship (PM-NAPS) | अप्रेंटिसशिप (PM-NAPS) | needs human check |
| Learn a job at a real workplace and earn a monthly stipend while you learn. For ages 14 to 35. | असली काम की जगह पर काम सीखें और सीखते हुए हर महीने वज़ीफ़ा पाएँ। 14 से 35 साल की उम्र के लिए। | needs human check |
| Jan Shikshan Sansthan (JSS) | जन शिक्षण संस्थान (JSS) | needs human check |
| Low-cost job training close to home, with flexible timings. Mainly for women, rural youth and low-income families. For ages 15 to 45. | घर के पास, सुविधा के समय पर, कम फ़ीस में काम की ट्रेनिंग। ख़ासकर महिलाओं, गाँव के युवाओं और कम कमाई वाले परिवारों के लिए। 15 से 45 साल की उम्र के लिए। | needs human check |
| National Career Service (NCS) | राष्ट्रीय करियर सेवा (NCS) | needs human check |
| A free government service for job search, career advice and job fairs. NCS never charges a fee, so do not pay anyone who asks for one. | नौकरी खोजने, करियर की सलाह और रोज़गार मेलों के लिए मुफ़्त सरकारी सेवा। NCS कभी फ़ीस नहीं लेती, इसलिए पैसे माँगने वाले किसी को भी पैसे न दें। | needs human check |
| Krishi Vigyan Kendra (KVK) | कृषि विज्ञान केंद्र (KVK) | needs human check |
| Farm science centres that train farmers in better farming methods. Ask your agriculture office where the nearest one is. | खेती के विज्ञान केंद्र, जो किसानों को बेहतर खेती के तरीक़े सिखाते हैं। अपने कृषि दफ़्तर से पूछें कि सबसे पास का केंद्र कहाँ है। | needs human check |
| SWAYAM online courses | SWAYAM ऑनलाइन कोर्स | needs human check |
| Free online courses from Class 9 to post-graduation. The course is free, but the certificate exam has a fee. | कक्षा 9 से पोस्ट-ग्रेजुएशन तक मुफ़्त ऑनलाइन कोर्स। कोर्स मुफ़्त है, लेकिन प्रमाण पत्र की परीक्षा की फ़ीस लगती है। | needs human check |

## Malayalam

### Malayalam: On every screen

| English | Malayalam | Status |
|---|---|---|
| Student project | വിദ്യാർത്ഥി പ്രോജക്ട് | needs human check |
| This is a student project. It gives suggestions, not decisions. The official portal or a local officer confirms eligibility. | ഇതൊരു വിദ്യാർത്ഥി പ്രോജക്ടാണ്. ഇത് നിർദ്ദേശങ്ങൾ മാത്രമാണ് തരുന്നത്, തീരുമാനങ്ങളല്ല. അർഹത ഉറപ്പാക്കുന്നത് ഔദ്യോഗിക പോർട്ടലോ പ്രാദേശിക ഉദ്യോഗസ്ഥരോ ആണ്. | needs human check |
| Not a government website. | ഇത് സർക്കാർ വെബ്‌സൈറ്റല്ല. | needs human check |
| Skip to main content | പ്രധാന ഭാഗത്തേക്ക് പോകുക | needs human check |
| opens in your browser | ബ്രൗസറിൽ തുറക്കും | needs human check |
| Last verified: {date} | അവസാനം പരിശോധിച്ച തീയതി: {date} | needs human check |
| Not yet verified | ഇതുവരെ പരിശോധിച്ചിട്ടില്ല | needs human check |
| Ready to use without internet. | ഇനി ഇന്റർനെറ്റ് ഇല്ലാതെയും ഉപയോഗിക്കാം. | needs human check |
| Scheme Helper is opening … | Scheme Helper തുറക്കുന്നു … | needs human check |
| Nothing happens? Check your internet connection. Then tap “Try again”. | ഒന്നും സംഭവിക്കുന്നില്ലേ? ഇന്റർനെറ്റ് കണക്ഷൻ പരിശോധിക്കുക. എന്നിട്ട് “വീണ്ടും ശ്രമിക്കുക” അമർത്തുക. | needs human check |
| Try again | വീണ്ടും ശ്രമിക്കുക | needs human check |
| and | കൂടാതെ | needs human check |
| January | ജനുവരി | needs human check |
| February | ഫെബ്രുവരി | needs human check |
| March | മാർച്ച് | needs human check |
| April | ഏപ്രിൽ | needs human check |
| May | മേയ് | needs human check |
| June | ജൂൺ | needs human check |
| July | ജൂലൈ | needs human check |
| August | ഓഗസ്റ്റ് | needs human check |
| September | സെപ്റ്റംബർ | needs human check |
| October | ഒക്‌ടോബർ | needs human check |
| November | നവംബർ | needs human check |
| December | ഡിസംബർ | needs human check |

### Malayalam: Links and menus

| English | Malayalam | Status |
|---|---|---|
| More pages | കൂടുതൽ പേജുകൾ | needs human check |
| Language | ഭാഷ | needs human check |
| Home | ഹോം | needs human check |
| How it works | ഇത് എങ്ങനെ പ്രവർത്തിക്കുന്നു | needs human check |
| Get help | സഹായം തേടുക | needs human check |
| About | ഞങ്ങളെക്കുറിച്ച് | needs human check |
| Back | തിരികെ | needs human check |
| Back to my results | നിർദ്ദേശങ്ങളിലേക്ക് മടങ്ങുക | needs human check |
| Start | തുടങ്ങുക | needs human check |

### Malayalam: Delete button

| English | Malayalam | Status |
|---|---|---|
| Delete my answers | ഉത്തരങ്ങൾ മായ്ക്കുക | needs human check |
| Your answers, ticks and feedback are deleted. Nothing is saved on this device. | നിങ്ങളുടെ ഉത്തരങ്ങളും ടിക്കുകളും അഭിപ്രായവും മായ്ച്ചു. ഈ ഉപകരണത്തിൽ ഒന്നും സൂക്ഷിച്ചിട്ടില്ല. | needs human check |

### Malayalam: Welcome screen

| English | Malayalam | Status |
|---|---|---|
| Find schemes your family can check | നിങ്ങളുടെ കുടുംബത്തിന് നോക്കാവുന്ന പദ്ധതികൾ കണ്ടെത്തുക | needs human check |
| Answer five short questions. We suggest government schemes to check, say why, and list the papers to carry. | അഞ്ച് ചെറിയ ചോദ്യങ്ങൾക്ക് ഉത്തരം നൽകുക. പരിശോധിക്കാവുന്ന സർക്കാർ പദ്ധതികൾ ഞങ്ങൾ നിർദ്ദേശിക്കും, കാരണം പറയും, കൊണ്ടുപോകേണ്ട രേഖകളും കാണിക്കും. | needs human check |
| Choose your language | നിങ്ങളുടെ ഭാഷ തിരഞ്ഞെടുക്കുക | needs human check |
| Your privacy | നിങ്ങളുടെ സ്വകാര്യത | needs human check |
| We never ask for your name, phone number, address, Aadhaar or any ID number. | നിങ്ങളുടെ പേരോ ഫോൺ നമ്പറോ വിലാസമോ ആധാറോ മറ്റ് തിരിച്ചറിയൽ നമ്പറോ ഞങ്ങൾ ഒരിക്കലും ചോദിക്കില്ല. | needs human check |
| Your answers stay on this device. They are not sent to anyone. | നിങ്ങളുടെ ഉത്തരങ്ങൾ ഈ ഉപകരണത്തിൽ മാത്രം ഇരിക്കും. അവ ആർക്കും അയയ്ക്കില്ല. | needs human check |
| You can delete everything at any time. | എപ്പോൾ വേണമെങ്കിലും എല്ലാം മായ്ക്കാം. | needs human check |
| I agree, start | സമ്മതമാണ്, തുടങ്ങാം | needs human check |
| Continue | തുടരുക | needs human check |
| No, thanks | വേണ്ട, നന്ദി | needs human check |
| That is fine. We will not ask you anything. You can still read about the schemes on their official websites, or ask a volunteer or your local office. | കുഴപ്പമില്ല. ഞങ്ങൾ ഒന്നും ചോദിക്കില്ല. പദ്ധതികളെക്കുറിച്ച് അവയുടെ ഔദ്യോഗിക വെബ്‌സൈറ്റുകളിൽ വായിക്കാം. അല്ലെങ്കിൽ ഒരു വോളന്റിയറോടോ അടുത്തുള്ള ഓഫീസിലോ ചോദിക്കാം. | needs human check |

### Malayalam: Remember switch

| English | Malayalam | Status |
|---|---|---|
| Remember on this device | ഈ ഉപകരണത്തിൽ ഓർത്തുവയ്ക്കുക | needs human check |
| Leave this off if other people use this device. When it is off, your answers disappear when you close the page. | മറ്റുള്ളവരും ഈ ഉപകരണം ഉപയോഗിക്കുന്നുണ്ടെങ്കിൽ ഇത് ഓണാക്കരുത്. ഇത് ഓഫാണെങ്കിൽ, പേജ് അടയ്ക്കുമ്പോൾ നിങ്ങളുടെ ഉത്തരങ്ങൾ മാഞ്ഞുപോകും. | needs human check |

### Malayalam: Questions

| English | Malayalam | Status |
|---|---|---|
| Question {n} of {total} | ചോദ്യം {n} / {total} | needs human check |
| You can skip this one. | ഈ ചോദ്യം ഒഴിവാക്കാം. | needs human check |
| Skip | ഒഴിവാക്കുക | needs human check |
| your answer now | ഇപ്പോഴത്തെ നിങ്ങളുടെ ഉത്തരം | needs human check |
| Hello! There are no wrong answers. | നമസ്കാരം! ഇവിടെ തെറ്റായ ഉത്തരങ്ങളില്ല. | needs human check |
| You said: | നിങ്ങൾ പറഞ്ഞത്: | needs human check |
| Which age group are you in? | നിങ്ങളുടെ പ്രായം ഏത് വിഭാഗത്തിലാണ്? | needs human check |
| What work do you do? | നിങ്ങൾ എന്ത് ജോലിയാണ് ചെയ്യുന്നത്? | needs human check |
| About how much does your whole family earn in a year? | നിങ്ങളുടെ കുടുംബത്തിന് മുഴുവനായി ഒരു വർഷം ഏകദേശം എത്ര വരുമാനമുണ്ട്? | needs human check |
| What do you need help with most? | നിങ്ങൾക്ക് ഏറ്റവും കൂടുതൽ സഹായം വേണ്ടത് എന്തിനാണ്? | needs human check |
| Do you live in a village or in a town? | നിങ്ങൾ താമസിക്കുന്നത് ഗ്രാമത്തിലാണോ നഗരത്തിലാണോ? | needs human check |

### Malayalam: Results

| English | Malayalam | Status |
|---|---|---|
| Your suggestions | നിങ്ങൾക്കുള്ള നിർദ്ദേശങ്ങൾ | needs human check |
| Suggested for you | AI നിർദ്ദേശിക്കുന്നവ | needs human check |
| Chosen by the AI and passed by the rule check. The best match comes first. | ഇവ AI തിരഞ്ഞെടുത്തതാണ്. നിയമ പരിശോധനയിലും ഇവ യോജിച്ചു. ഏറ്റവും യോജിച്ചത് ആദ്യം വരുന്നു. | needs human check |
| Also worth checking | ഇവയും പരിശോധിക്കാം | needs human check |
| These come from the scheme rules, not from the AI. | ഇവ പദ്ധതിയുടെ നിയമങ്ങൾ അനുസരിച്ച് വന്നതാണ്, AI തിരഞ്ഞെടുത്തതല്ല. | needs human check |
| Suggested because {reasons}. | നിർദ്ദേശിക്കാൻ കാരണം: {reasons}. | needs human check |
| The basic rules fit because {reasons}. | അടിസ്ഥാന നിയമങ്ങൾ യോജിക്കാൻ കാരണം: {reasons}. | needs human check |
| See details of {scheme} | {scheme}: വിശദാംശങ്ങൾ കാണുക | needs human check |
| See details | വിശദാംശങ്ങൾ കാണുക | needs human check |
| None of our four schemes helps with housing, so we will not force a match. Please ask your panchayat, municipal office or a volunteer about housing help. | ഞങ്ങളുടെ നാല് പദ്ധതികളിൽ ഒന്നും വീടിനുള്ള സഹായം നൽകുന്നില്ല. അതുകൊണ്ട് യോജിക്കാത്ത ഒന്ന് ഞങ്ങൾ കാണിക്കില്ല. വീടിനുള്ള സഹായത്തെക്കുറിച്ച് പഞ്ചായത്തിലോ നഗരസഭാ ഓഫീസിലോ ഒരു വോളന്റിയറോടോ ചോദിക്കുക. | needs human check |
| The AI did not find a clear match, but the basic rules of the scheme below fit your answers. Please check it. | AI-ക്ക് വ്യക്തമായി യോജിക്കുന്ന ഒന്ന് കണ്ടെത്താനായില്ല. എന്നാൽ താഴെയുള്ള പദ്ധതിയുടെ അടിസ്ഥാന നിയമങ്ങൾ നിങ്ങളുടെ ഉത്തരങ്ങളുമായി യോജിക്കുന്നു. അത് പരിശോധിക്കുക. | needs human check |
| We are sorry, none of our four schemes clearly fits your answers. This does not mean there is no help for you. A volunteer or your local office may know other schemes. | ക്ഷമിക്കണം, ഞങ്ങളുടെ നാല് പദ്ധതികളിൽ ഒന്നും നിങ്ങളുടെ ഉത്തരങ്ങളുമായി വ്യക്തമായി യോജിക്കുന്നില്ല. നിങ്ങൾക്ക് ഒരു സഹായവും ഇല്ലെന്ന് ഇതിന് അർത്ഥമില്ല. ഒരു വോളന്റിയർക്കോ അടുത്തുള്ള ഓഫീസിനോ മറ്റ് പദ്ധതികൾ അറിയാമായിരിക്കും. | needs human check |
| Your answers | നിങ്ങളുടെ ഉത്തരങ്ങൾ | needs human check |
| Change | മാറ്റുക | needs human check |
| What next? | ഇനി എന്ത്? | needs human check |
| Training and job pathways | പരിശീലനത്തിനും ജോലിക്കുമുള്ള വഴികൾ | needs human check |
| Get help from a volunteer | ഒരു വോളന്റിയറുടെ സഹായം തേടുക | needs human check |
| See how the AI decided | AI എങ്ങനെ തീരുമാനിച്ചു എന്ന് കാണുക | needs human check |
| Tell us if this helped | ഇത് സഹായിച്ചോ എന്ന് പറയുക | needs human check |

### Malayalam: Scheme details: headings

| English | Malayalam | Status |
|---|---|---|
| What you get | എന്ത് കിട്ടും | needs human check |
| Who it is for | ഇത് ആർക്കുള്ളതാണ് | needs human check |
| Basic conditions | അടിസ്ഥാന നിബന്ധനകൾ | needs human check |
| Who may not get it, and limits | ആർക്ക് കിട്ടാതിരിക്കാം, പരിമിതികൾ | needs human check |
| Difficult words | ബുദ്ധിമുട്ടുള്ള വാക്കുകൾ | needs human check |
| Papers to carry | കൊണ്ടുപോകേണ്ട രേഖകൾ | needs human check |
| Tick what you already have. | കൈയിലുള്ളവയിൽ ടിക്ക് ചെയ്യുക. | needs human check |
| {done} of {total} ready | {total} എണ്ണത്തിൽ {done} എണ്ണം തയ്യാർ | needs human check |
| Official helpline | ഔദ്യോഗിക ഹെൽപ്‌ലൈൻ | needs human check |
| If you live in {state} | നിങ്ങൾ താമസിക്കുന്ന സംസ്ഥാനം {state} ആണെങ്കിൽ | needs human check |
| Open the official website | ഔദ്യോഗിക വെബ്‌സൈറ്റ് തുറക്കുക | needs human check |
| Where we checked these facts | ഈ വിവരങ്ങൾ ഞങ്ങൾ പരിശോധിച്ച ഇടം | needs human check |
| Status | ഇപ്പോഴത്തെ നില | needs human check |

### Malayalam: Training and jobs: headings

| English | Malayalam | Status |
|---|---|---|
| Options linked to your need: {need}. | നിങ്ങളുടെ ആവശ്യവുമായി ബന്ധപ്പെട്ട വഴികൾ: {need}. | needs human check |
| Answer the questions to see only the options for your need and age. | നിങ്ങളുടെ ആവശ്യത്തിനും പ്രായത്തിനും ചേർന്ന വഴികൾ മാത്രം കാണാൻ ചോദ്യങ്ങൾക്ക് ഉത്തരം നൽകുക. | needs human check |
| Training does not solve this need directly. These options may help someone in your family to earn more. | പരിശീലനം ഈ ആവശ്യത്തിന് നേരിട്ടുള്ള പരിഹാരമല്ല. എന്നാൽ നിങ്ങളുടെ കുടുംബത്തിലെ ഒരാൾക്ക് കൂടുതൽ വരുമാനം നേടാൻ ഇവ സഹായിച്ചേക്കാം. | needs human check |
| We do not show live job openings. | ഇപ്പോഴുള്ള ജോലി ഒഴിവുകൾ ഞങ്ങൾ കാണിക്കുന്നില്ല. | needs human check |
| Open {name} | {name} തുറക്കുക | needs human check |
| Free helpline | സൗജന്യ ഹെൽപ്‌ലൈൻ | needs human check |
| We have no verified training option for this need and age. A volunteer or your local office can help. | ഈ ആവശ്യത്തിനും പ്രായത്തിനും ചേർന്ന, ഞങ്ങൾ പരിശോധിച്ച പരിശീലനമൊന്നും ഇവിടെയില്ല. ഒരു വോളന്റിയർക്കോ അടുത്തുള്ള ഓഫീസിനോ സഹായിക്കാൻ കഴിയും. | needs human check |

### Malayalam: Feedback

| English | Malayalam | Status |
|---|---|---|
| Did this help you? | ഇത് നിങ്ങളെ സഹായിച്ചോ? | needs human check |
| Yes, it helped | അതെ, സഹായിച്ചു | needs human check |
| No, not really | ഇല്ല, അത്ര സഹായിച്ചില്ല | needs human check |
| Thank you! We are glad it helped. | നന്ദി! സഹായിച്ചതിൽ ഞങ്ങൾക്ക് സന്തോഷമുണ്ട്. | needs human check |
| Thank you for telling us. A volunteer may be able to help you better. | പറഞ്ഞതിന് നന്ദി. ഒരു വോളന്റിയർക്ക് നിങ്ങളെ കൂടുതൽ നന്നായി സഹായിക്കാൻ കഴിഞ്ഞേക്കും. | needs human check |
| Your feedback stays on this device. Nobody else can see it, not even our team. | നിങ്ങളുടെ അഭിപ്രായം ഈ ഉപകരണത്തിൽ മാത്രം ഇരിക്കും. മറ്റാർക്കും അത് കാണാനാവില്ല, ഞങ്ങളുടെ ടീമിനുപോലും. | needs human check |

### Malayalam: Help from a volunteer

| English | Malayalam | Status |
|---|---|---|
| You can show this page to a volunteer, a teacher or an officer. They can help you check a scheme and fill in the form. | ഈ പേജ് ഒരു വോളന്റിയറെയോ അധ്യാപകരെയോ ഉദ്യോഗസ്ഥരെയോ കാണിക്കാം. പദ്ധതി പരിശോധിക്കാനും ഫോം പൂരിപ്പിക്കാനും അവർക്ക് നിങ്ങളെ സഹായിക്കാൻ കഴിയും. | needs human check |
| Where to ask | എവിടെ ചോദിക്കാം | needs human check |
| A teacher or a volunteer you trust | നിങ്ങൾക്ക് വിശ്വാസമുള്ള അധ്യാപകരോടോ വോളന്റിയറോടോ | needs human check |
| Your panchayat, municipal or ward office | പഞ്ചായത്ത്, നഗരസഭ അല്ലെങ്കിൽ വാർഡ് ഓഫീസിൽ | needs human check |
| A Common Service Centre (CSC). They may charge a small fee, so ask first | ഒരു കോമൺ സർവീസ് സെന്ററിൽ (CSC). അവർ ചെറിയ ഫീസ് വാങ്ങിയേക്കാം, അതുകൊണ്ട് ആദ്യം ചോദിക്കുക | needs human check |
| For health cover: a hospital that is part of PM-JAY | ചികിത്സാ സഹായത്തിന്: PM-JAY പദ്ധതിയിലുള്ള ഒരു ആശുപത്രിയിൽ | needs human check |
| What to carry | എന്ത് കൊണ്ടുപോകണം | needs human check |
| For the schemes on your results page: | നിങ്ങൾക്ക് നിർദ്ദേശിച്ച പദ്ധതികൾക്ക്: | needs human check |
| Answer the questions first to see the exact papers for your schemes. Most schemes ask for Aadhaar and bank account details. | നിങ്ങളുടെ പദ്ധതികൾക്ക് വേണ്ട രേഖകൾ കൃത്യമായി കാണാൻ ആദ്യം ചോദ്യങ്ങൾക്ക് ഉത്തരം നൽകുക. മിക്ക പദ്ധതികളും ആധാറും ബാങ്ക് അക്കൗണ്ട് വിവരങ്ങളും ചോദിക്കും. | needs human check |
| What to ask | എന്ത് ചോദിക്കണം | needs human check |
| Is this scheme open now, and what is the last date? | ഈ പദ്ധതിക്ക് ഇപ്പോൾ അപേക്ഷിക്കാമോ? അവസാന തീയതി എന്നാണ്? | needs human check |
| Does my family meet all the conditions? | എന്റെ കുടുംബം എല്ലാ നിബന്ധനകളും പാലിക്കുന്നുണ്ടോ? | needs human check |
| Which papers are missing, and where do I get them? | ഏതൊക്കെ രേഖകളാണ് ഇനി വേണ്ടത്? അവ എവിടെ കിട്ടും? | needs human check |
| Is there any fee? Can I get a receipt or an application number? | ഫീസ് ഉണ്ടോ? രസീതോ അപേക്ഷാ നമ്പറോ കിട്ടുമോ? | needs human check |
| Official helplines | ഔദ്യോഗിക ഹെൽപ്‌ലൈനുകൾ | needs human check |
| We checked these numbers on official websites. | ഈ നമ്പറുകൾ ഞങ്ങൾ ഔദ്യോഗിക വെബ്‌സൈറ്റുകളിൽ പരിശോധിച്ചതാണ്. | needs human check |
| Stay safe | സൂക്ഷിക്കുക | needs human check |
| Never share a one-time password (OTP), a PIN or a bank password with a caller. | ഒറ്റത്തവണ പാസ്‌വേഡ് (OTP), PIN, ബാങ്ക് പാസ്‌വേഡ് എന്നിവ വിളിക്കുന്ന ആർക്കും ഒരിക്കലും പറഞ്ഞുകൊടുക്കരുത്. | needs human check |

### Malayalam: How it works

| English | Malayalam | Status |
|---|---|---|
| The problem | പ്രശ്നം | needs human check |
| Many families do not know which government schemes they can apply for. The rules are long, and the information is on many different websites. | ഏതൊക്കെ സർക്കാർ പദ്ധതികൾക്ക് അപേക്ഷിക്കാം എന്ന് പല കുടുംബങ്ങൾക്കും അറിയില്ല. നിയമങ്ങൾ നീണ്ടതാണ്. വിവരങ്ങൾ പല വെബ്‌സൈറ്റുകളിലായി കിടക്കുന്നു. | needs human check |
| How the AI decided | AI എങ്ങനെ തീരുമാനിച്ചു | needs human check |
| Our AI is a decision tree. It is like a flowchart: it asks one yes-or-no question at a time until it reaches an end point. | ഞങ്ങളുടെ AI ഒരു തീരുമാന വൃക്ഷമാണ് (decision tree). അത് ഒരു ഫ്ലോചാർട്ട് പോലെയാണ്. അവസാന സ്ഥാനത്ത് എത്തുന്നതുവരെ, “അതെ” അല്ലെങ്കിൽ “അല്ല” എന്ന് ഉത്തരം പറയാവുന്ന ചോദ്യങ്ങൾ അത് ഓരോന്നായി ചോദിക്കും. | needs human check |
| You have not answered the questions yet, so this is an example: a farmer in a village with a low income who needs help with farming. | നിങ്ങൾ ഇതുവരെ ചോദ്യങ്ങൾക്ക് ഉത്തരം നൽകിയിട്ടില്ല. അതുകൊണ്ട് ഇതൊരു ഉദാഹരണമാണ്: ഗ്രാമത്തിൽ താമസിക്കുന്ന, വരുമാനം കുറഞ്ഞ, കൃഷിയിൽ സഹായം ആവശ്യമുള്ള ഒരു കർഷക കുടുംബം. | needs human check |
| This is the real path for your own answers. | ഇത് നിങ്ങളുടെ ഉത്തരങ്ങളുടെ യഥാർത്ഥ വഴിയാണ്. | needs human check |
| Yes | അതെ | needs human check |
| No | അല്ല | needs human check |
| End point | അവസാന സ്ഥാനം | needs human check |
| The tree learned from made-up families. In training, {samples} of them reached this same end point. This is how they were labelled: | ഈ വൃക്ഷം സാങ്കൽപ്പിക കുടുംബങ്ങളിൽ നിന്നാണ് പഠിച്ചത്. പരിശീലനത്തിൽ അവയിൽ {samples} കുടുംബങ്ങൾ ഇതേ അവസാന സ്ഥാനത്ത് എത്തി. അവയ്ക്ക് നൽകിയിരുന്ന ഉത്തരങ്ങൾ: | needs human check |
| This is not your chance of getting the scheme. | ഇത് നിങ്ങൾക്ക് പദ്ധതി കിട്ടാനുള്ള സാധ്യതയല്ല. | needs human check |
| No clear match | വ്യക്തമായി യോജിക്കുന്നതില്ല | needs human check |
| Then the rule check | പിന്നെ നിയമ പരിശോധന | needs human check |
| The rules are checked after the AI. A scheme that clearly does not fit is removed, even if the AI picked it. | AI-ക്ക് ശേഷം നിയമങ്ങൾ പരിശോധിക്കുന്നു. വ്യക്തമായി യോജിക്കാത്ത പദ്ധതി, AI തിരഞ്ഞെടുത്തതാണെങ്കിൽപ്പോലും ഒഴിവാക്കും. | needs human check |
| Fits the rules | നിയമങ്ങളുമായി യോജിക്കുന്നു | needs human check |
| Does not fit | യോജിക്കുന്നില്ല | needs human check |
| The rule check removed this AI suggestion | AI-യുടെ ഈ നിർദ്ദേശം നിയമ പരിശോധന ഒഴിവാക്കി | needs human check |
| The real test score | യഥാർത്ഥ പരിശോധനാ സ്കോർ | needs human check |
| The tree gave the expected label for {score} of {tested} made-up families that it had never seen before. | വൃക്ഷം മുമ്പ് കണ്ടിട്ടില്ലാത്ത {tested} സാങ്കൽപ്പിക കുടുംബങ്ങളിൽ {score} കുടുംബങ്ങൾക്ക് അത് പ്രതീക്ഷിച്ച ഉത്തരം നൽകി. | needs human check |
| We changed {noise} of the {profiles} labels to wrong ones on purpose, because real data has mistakes too. So a perfect score is not possible. | {profiles} ഉത്തരങ്ങളിൽ {noise} എണ്ണം ഞങ്ങൾ മനഃപൂർവം തെറ്റായി മാറ്റി. കാരണം, യഥാർത്ഥ ഡാറ്റയിലും തെറ്റുകളുണ്ടാകും. അതുകൊണ്ട് മുഴുവൻ സ്കോർ നേടാൻ കഴിയില്ല. | needs human check |
| Is it fair to different groups? | എല്ലാ വിഭാഗക്കാർക്കും ഒരുപോലെയാണോ? | needs human check |
| Gender is never given to the AI. We use it only to check that the score is similar for everyone. | ഒരാൾ സ്ത്രീയോ പുരുഷനോ മറ്റ് ലിംഗവിഭാഗമോ എന്ന് AI-യോട് ഒരിക്കലും പറയുന്നില്ല. സ്കോർ എല്ലാവർക്കും ഏകദേശം ഒരുപോലെയാണോ എന്ന് നോക്കാൻ മാത്രമാണ് ഞങ്ങൾ അത് ഉപയോഗിക്കുന്നത്. | needs human check |
| Families tested | പരിശോധിച്ച കുടുംബങ്ങൾ | needs human check |
| Women | സ്ത്രീകൾ | needs human check |
| Men | പുരുഷന്മാർ | needs human check |
| Other gender | മറ്റ് ലിംഗവിഭാഗങ്ങൾ | needs human check |
| Village | ഗ്രാമം | needs human check |
| Town or city | നഗരം | needs human check |
| Place skipped | സ്ഥലം പറയാത്തവർ | needs human check |
| The limits | പരിമിതികൾ | needs human check |
| The AI learned from made-up families, not real ones. The score shows it learned our rules well. It does not prove that the advice is right for every real family. | AI പഠിച്ചത് സാങ്കൽപ്പിക കുടുംബങ്ങളിൽ നിന്നാണ്, യഥാർത്ഥ കുടുംബങ്ങളിൽ നിന്നല്ല. അത് ഞങ്ങളുടെ നിയമങ്ങൾ നന്നായി പഠിച്ചു എന്ന് സ്കോർ കാണിക്കുന്നു. ഓരോ യഥാർത്ഥ കുടുംബത്തിനും ഈ ഉപദേശം ശരിയാണെന്ന് അത് തെളിയിക്കുന്നില്ല. | needs human check |
| It knows only four schemes. There are many more. | ഇതിന് നാല് പദ്ധതികൾ മാത്രമേ അറിയൂ. വേറെ ധാരാളം പദ്ധതികളുണ്ട്. | needs human check |
| It asks only five questions, so it cannot check every condition. | ഇത് അഞ്ച് ചോദ്യങ്ങൾ മാത്രമേ ചോദിക്കുന്നുള്ളൂ. അതുകൊണ്ട് എല്ലാ നിബന്ധനകളും പരിശോധിക്കാൻ കഴിയില്ല. | needs human check |
| Scheme rules change. Always check the official website. | പദ്ധതികളുടെ നിയമങ്ങൾ മാറും. എപ്പോഴും ഔദ്യോഗിക വെബ്‌സൈറ്റ് നോക്കുക. | needs human check |

### Malayalam: About

| English | Malayalam | Status |
|---|---|---|
| About this project | ഈ പ്രോജക്ടിനെക്കുറിച്ച് | needs human check |
| An AI Approach to Poverty Reduction | ദാരിദ്ര്യം കുറയ്ക്കാൻ ഒരു AI സമീപനം | needs human check |
| A Class XII Artificial Intelligence practical project. | ക്ലാസ് XII-ലെ നിർമിതബുദ്ധി (AI) വിഷയത്തിന്റെ പ്രാക്ടിക്കൽ പ്രോജക്ട്. | needs human check |
| School | സ്കൂൾ | needs human check |
| Maharishi Vidya Mandir, Avadi | മഹർഷി വിദ്യാ മന്ദിർ, ആവടി | needs human check |
| Class | ക്ലാസ് | needs human check |
| Guided by | മാർഗനിർദ്ദേശം | needs human check |
| Team | ടീം | needs human check |
| Scheme Helper is made by students. It is not linked to the Government of India or to any scheme. | Scheme Helper ഉണ്ടാക്കിയത് വിദ്യാർത്ഥികളാണ്. ഇതിന് ഇന്ത്യാ ഗവൺമെന്റുമായോ ഏതെങ്കിലും പദ്ധതിയുമായോ ബന്ധമില്ല. | needs human check |

### Malayalam: Home page

| English | Malayalam | Status |
|---|---|---|
| Your family may be able to get help. Find out what to check. | നിങ്ങളുടെ കുടുംബത്തിന് സഹായം കിട്ടിയേക്കാം. എന്ത് പരിശോധിക്കണം എന്ന് കണ്ടെത്തുക. | needs human check |
| Five easy questions. No name, no login, no fee. Scheme Helper suggests government schemes, says why, and lists the papers to carry. | അഞ്ച് എളുപ്പമുള്ള ചോദ്യങ്ങൾ. പേര് വേണ്ട, ലോഗിൻ വേണ്ട, ഫീസ് ഇല്ല. Scheme Helper സർക്കാർ പദ്ധതികൾ നിർദ്ദേശിക്കും, കാരണം പറയും, കൊണ്ടുപോകേണ്ട രേഖകളും കാണിക്കും. | needs human check |
| Example of a chat | സംഭാഷണത്തിന്റെ ഒരു ഉദാഹരണം | needs human check |
| Farming | കൃഷി | needs human check |
| You could check PM-KISAN. | നിങ്ങൾക്ക് PM-KISAN പരിശോധിക്കാം. | needs human check |
| Suggested because you work in farming and you need help with farming. | നിർദ്ദേശിക്കാൻ കാരണം: നിങ്ങളുടെ ജോലി കൃഷിയാണ് കൂടാതെ നിങ്ങൾക്ക് കൃഷിയിൽ സഹായം വേണം. | needs human check |
| Poverty has fallen, but help must still reach each family | ദാരിദ്ര്യം കുറഞ്ഞു, എന്നാൽ സഹായം ഇനിയും ഓരോ കുടുംബത്തിലും എത്തണം | needs human check |
| The share of people living in poverty fell between 2015-16 and 2019-21. Still, a family can only use a scheme if it knows about it, understands the rules and has the right papers. | 2015-16-നും 2019-21-നും ഇടയിൽ ദാരിദ്ര്യത്തിൽ കഴിയുന്നവരുടെ ശതമാനം കുറഞ്ഞു. എങ്കിലും ഒരു പദ്ധതിയെക്കുറിച്ച് അറിയുകയും അതിന്റെ നിയമങ്ങൾ മനസ്സിലാക്കുകയും ശരിയായ രേഖകൾ കൈയിലുണ്ടാകുകയും ചെയ്താൽ മാത്രമേ ഒരു കുടുംബത്തിന് അത് ഉപയോഗിക്കാൻ കഴിയൂ. | needs human check |
| of people in India were living in poverty in {years} | ഇന്ത്യയിലെ ജനങ്ങളിൽ ഇത്ര ശതമാനം {years} കാലത്ത് ദാരിദ്ര്യത്തിലായിരുന്നു | needs human check |
| This counts health, education and living conditions together (multidimensional poverty). | ആരോഗ്യം, വിദ്യാഭ്യാസം, ജീവിതസാഹചര്യം എന്നിവ ഒരുമിച്ച് നോക്കിയുള്ള കണക്കാണിത് (ബഹുമുഖ ദാരിദ്ര്യം). | needs human check |
| Source: NITI Aayog, in a PIB release of 17 July 2023 | ഉറവിടം: നീതി ആയോഗ്, 2023 ജൂലൈ 17-ലെ PIB പത്രക്കുറിപ്പ് | needs human check |
| Answer | ഉത്തരം നൽകുക | needs human check |
| Tap your answers to five short questions. You can skip the last one. | അഞ്ച് ചെറിയ ചോദ്യങ്ങൾക്കുള്ള ഉത്തരങ്ങളിൽ തൊടുക. അവസാനത്തേത് ഒഴിവാക്കാം. | needs human check |
| See why | കാരണം കാണുക | needs human check |
| A small AI on your device suggests schemes, and a rule check removes wrong ones. | നിങ്ങളുടെ ഉപകരണത്തിലുള്ള ഒരു ചെറിയ AI പദ്ധതികൾ നിർദ്ദേശിക്കും. നിയമ പരിശോധന തെറ്റായവ ഒഴിവാക്കും. | needs human check |
| Check | പരിശോധിക്കുക | needs human check |
| Collect the papers and confirm on the official website or with a local officer. | രേഖകൾ ശേഖരിക്കുക. ഔദ്യോഗിക വെബ്‌സൈറ്റിലോ പ്രാദേശിക ഉദ്യോഗസ്ഥരോടോ ചോദിച്ച് ഉറപ്പാക്കുക. | needs human check |
| The four schemes we cover | ഇതിലുള്ള നാല് പദ്ധതികൾ | needs human check |
| What we promise | ഞങ്ങളുടെ ഉറപ്പ് | needs human check |
| No name, phone number, address, Aadhaar or ID number | പേരോ ഫോൺ നമ്പറോ വിലാസമോ ആധാറോ തിരിച്ചറിയൽ നമ്പറോ ചോദിക്കില്ല | needs human check |
| No login, no ads and no tracking | ലോഗിൻ ഇല്ല, പരസ്യമില്ല, നിങ്ങളെ പിന്തുടരില്ല | needs human check |
| Your answers stay on your device | നിങ്ങളുടെ ഉത്തരങ്ങൾ നിങ്ങളുടെ ഉപകരണത്തിൽ മാത്രം | needs human check |
| One button deletes everything | ഒരു ബട്ടൺ അമർത്തിയാൽ എല്ലാം മായും | needs human check |
| Install it like an app | ഇത് ഒരു ആപ്പ് പോലെ ഇൻസ്റ്റാൾ ചെയ്യാം | needs human check |
| Once installed, it opens like an app and also works without internet. | ഇൻസ്റ്റാൾ ചെയ്താൽ ഇത് ഒരു ആപ്പ് പോലെ തുറക്കും. ഇന്റർനെറ്റ് ഇല്ലാതെയും പ്രവർത്തിക്കും. | needs human check |
| Your device looks like: {device} | നിങ്ങളുടെ ഉപകരണം ഇതാണെന്ന് തോന്നുന്നു: {device} | needs human check |
| Choose your device to see the steps. | ഘട്ടങ്ങൾ കാണാൻ നിങ്ങളുടെ ഉപകരണം തിരഞ്ഞെടുക്കുക. | needs human check |
| Choose a device | ഒരു ഉപകരണം തിരഞ്ഞെടുക്കുക | needs human check |
| iPhone or iPad | iPhone അല്ലെങ്കിൽ iPad | needs human check |
| Open this website in Microsoft Edge or Google Chrome. | ഈ വെബ്‌സൈറ്റ് Microsoft Edge അല്ലെങ്കിൽ Google Chrome ബ്രൗസറിൽ തുറക്കുക. | needs human check |
| Click the install icon at the right end of the address bar. | വിലാസ ബാറിന്റെ വലത്തേ അറ്റത്തുള്ള ഇൻസ്റ്റാൾ ചിഹ്നത്തിൽ ക്ലിക്ക് ചെയ്യുക. | needs human check |
| Click “Install”. You can then open Scheme Helper from the Start menu. | “Install” ക്ലിക്ക് ചെയ്യുക. പിന്നീട് Start മെനുവിൽ നിന്ന് Scheme Helper തുറക്കാം. | needs human check |
| Open this website in Google Chrome. | ഈ വെബ്‌സൈറ്റ് Google Chrome ബ്രൗസറിൽ തുറക്കുക. | needs human check |
| Tap the menu with three dots near the address bar. | വിലാസ ബാറിന് അടുത്തുള്ള, മൂന്ന് കുത്തുകളുള്ള മെനുവിൽ തൊടുക. | needs human check |
| Tap “Install and create shortcut”, then “Install”. Some phones say “Add to Home screen”. | “Install and create shortcut” തൊടുക, പിന്നെ “Install” തൊടുക. ചില ഫോണുകളിൽ “Add to Home screen” എന്നായിരിക്കും. | needs human check |
| Open this website in Safari. | ഈ വെബ്‌സൈറ്റ് Safari ബ്രൗസറിൽ തുറക്കുക. | needs human check |
| Tap the “Share” button. If you do not see it, first tap the “Page Menu” or “More” button next to the address, then “Share”. | “Share” ബട്ടൺ തൊടുക. അത് കാണുന്നില്ലെങ്കിൽ, ആദ്യം വിലാസത്തിന് അടുത്തുള്ള “Page Menu” അല്ലെങ്കിൽ “More” ബട്ടൺ തൊടുക, പിന്നെ “Share” തൊടുക. | needs human check |
| Scroll down and tap “Add to Home Screen”. If you do not see it, tap “View More” first. | താഴേക്ക് നീക്കി “Add to Home Screen” തൊടുക. അത് കാണുന്നില്ലെങ്കിൽ, ആദ്യം “View More” തൊടുക. | needs human check |
| Keep “Open as Web App” on, then tap “Add”. | “Open as Web App” ഓണാക്കി വയ്ക്കുക, പിന്നെ “Add” തൊടുക. | needs human check |

### Malayalam: Reasons (they follow "Suggested because")

| English | Malayalam | Status |
|---|---|---|
| you are under 18 | നിങ്ങളുടെ പ്രായം 18-ൽ താഴെയാണ് | needs human check |
| you are 18 to 35 | നിങ്ങളുടെ പ്രായം 18 മുതൽ 35 വരെയാണ് | needs human check |
| you are 36 to 59 | നിങ്ങളുടെ പ്രായം 36 മുതൽ 59 വരെയാണ് | needs human check |
| you are 60 to 69 | നിങ്ങളുടെ പ്രായം 60 മുതൽ 69 വരെയാണ് | needs human check |
| you are 70 or above | നിങ്ങളുടെ പ്രായം 70 അല്ലെങ്കിൽ അതിൽ കൂടുതലാണ് | needs human check |
| you work in farming | നിങ്ങളുടെ ജോലി കൃഷിയാണ് | needs human check |
| you do daily-wage work | നിങ്ങളുടെ ജോലി ദിവസക്കൂലിപ്പണിയാണ് | needs human check |
| you run a small business | നിങ്ങൾ ചെറുകിട ബിസിനസ് നടത്തുന്നു | needs human check |
| you are a student | നിങ്ങൾ വിദ്യാർത്ഥിയാണ് | needs human check |
| you are unemployed | നിങ്ങൾക്ക് ഇപ്പോൾ ജോലിയില്ല | needs human check |
| you do other work | നിങ്ങൾ മറ്റൊരു ജോലി ചെയ്യുന്നു | needs human check |
| your family earns up to ₹1.2 lakh a year | നിങ്ങളുടെ കുടുംബ വരുമാനം വർഷത്തിൽ ₹1.2 ലക്ഷം വരെയാണ് | needs human check |
| your family earns ₹1.2 lakh to ₹2.5 lakh a year | നിങ്ങളുടെ കുടുംബ വരുമാനം വർഷത്തിൽ ₹1.2 ലക്ഷം മുതൽ ₹2.5 ലക്ഷം വരെയാണ് | needs human check |
| your family earns ₹2.5 lakh to ₹4.5 lakh a year | നിങ്ങളുടെ കുടുംബ വരുമാനം വർഷത്തിൽ ₹2.5 ലക്ഷം മുതൽ ₹4.5 ലക്ഷം വരെയാണ് | needs human check |
| your family earns ₹4.5 lakh to ₹8 lakh a year | നിങ്ങളുടെ കുടുംബ വരുമാനം വർഷത്തിൽ ₹4.5 ലക്ഷം മുതൽ ₹8 ലക്ഷം വരെയാണ് | needs human check |
| your family earns above ₹8 lakh a year | നിങ്ങളുടെ കുടുംബ വരുമാനം വർഷത്തിൽ ₹8 ലക്ഷത്തിൽ കൂടുതലാണ് | needs human check |
| you need help with farming | നിങ്ങൾക്ക് കൃഷിയിൽ സഹായം വേണം | needs human check |
| you need help with health | നിങ്ങൾക്ക് ചികിത്സയ്ക്ക് സഹായം വേണം | needs human check |
| you need help with education | നിങ്ങൾക്ക് പഠനത്തിന് സഹായം വേണം | needs human check |
| you need help with finding work | നിങ്ങൾക്ക് ജോലി കണ്ടെത്താൻ സഹായം വേണം | needs human check |
| you need help with housing | നിങ്ങൾക്ക് വീടിന് സഹായം വേണം | needs human check |
| you live in a village | നിങ്ങൾ ഗ്രാമത്തിൽ താമസിക്കുന്നു | needs human check |
| you live in a town or city | നിങ്ങൾ നഗരത്തിൽ താമസിക്കുന്നു | needs human check |
| you skipped the village or town question | ഗ്രാമമോ നഗരമോ എന്ന ചോദ്യം നിങ്ങൾ ഒഴിവാക്കി | needs human check |

### Malayalam: Questions the decision tree asks

| English | Malayalam | Status |
|---|---|---|
| Are you under 18? | നിങ്ങളുടെ പ്രായം 18-ൽ താഴെയാണോ? | needs human check |
| Are you 35 or younger? | നിങ്ങളുടെ പ്രായം 35 അല്ലെങ്കിൽ അതിൽ താഴെയാണോ? | needs human check |
| Are you 59 or younger? | നിങ്ങളുടെ പ്രായം 59 അല്ലെങ്കിൽ അതിൽ താഴെയാണോ? | needs human check |
| Are you 69 or younger? | നിങ്ങളുടെ പ്രായം 69 അല്ലെങ്കിൽ അതിൽ താഴെയാണോ? | needs human check |
| Does your family earn ₹1.2 lakh a year or less? | നിങ്ങളുടെ കുടുംബ വരുമാനം വർഷത്തിൽ ₹1.2 ലക്ഷമോ അതിൽ കുറവോ ആണോ? | needs human check |
| Does your family earn ₹2.5 lakh a year or less? | നിങ്ങളുടെ കുടുംബ വരുമാനം വർഷത്തിൽ ₹2.5 ലക്ഷമോ അതിൽ കുറവോ ആണോ? | needs human check |
| Does your family earn ₹4.5 lakh a year or less? | നിങ്ങളുടെ കുടുംബ വരുമാനം വർഷത്തിൽ ₹4.5 ലക്ഷമോ അതിൽ കുറവോ ആണോ? | needs human check |
| Does your family earn ₹8 lakh a year or less? | നിങ്ങളുടെ കുടുംബ വരുമാനം വർഷത്തിൽ ₹8 ലക്ഷമോ അതിൽ കുറവോ ആണോ? | needs human check |
| Is your work farming? | നിങ്ങളുടെ ജോലി കൃഷിയാണോ? | needs human check |
| Is your work daily-wage work? | നിങ്ങളുടെ ജോലി ദിവസക്കൂലിപ്പണിയാണോ? | needs human check |
| Do you run a small business? | നിങ്ങളുടെ ജോലി ചെറുകിട ബിസിനസ് ആണോ? | needs human check |
| Are you a student? | നിങ്ങൾ വിദ്യാർത്ഥിയാണോ? | needs human check |
| Are you unemployed? | നിങ്ങൾ ജോലിയില്ലാത്ത ആളാണോ? | needs human check |
| Did you choose “Other” as your work? | ജോലിയായി തിരഞ്ഞെടുത്തത് “മറ്റുള്ളവ” ആണോ? | needs human check |
| Is farming your main need? | നിങ്ങളുടെ പ്രധാന ആവശ്യം കൃഷിയാണോ? | needs human check |
| Is health your main need? | നിങ്ങളുടെ പ്രധാന ആവശ്യം ചികിത്സയാണോ? | needs human check |
| Is education your main need? | നിങ്ങളുടെ പ്രധാന ആവശ്യം പഠനമാണോ? | needs human check |
| Is employment your main need? | നിങ്ങളുടെ പ്രധാന ആവശ്യം ജോലിയാണോ? | needs human check |
| Is housing your main need? | നിങ്ങളുടെ പ്രധാന ആവശ്യം വീടാണോ? | needs human check |
| Do you live in a village? | നിങ്ങൾ താമസിക്കുന്നത് ഗ്രാമത്തിലാണോ? | needs human check |
| Do you live in a town or city? | നിങ്ങൾ താമസിക്കുന്നത് നഗരത്തിലാണോ? | needs human check |
| Did you skip the village or town question? | ഗ്രാമമോ നഗരമോ എന്ന ചോദ്യം ഒഴിവാക്കിയതാണോ? | needs human check |

### Malayalam: Difficult words explained

| English | Malayalam | Status |
|---|---|---|
| An electronic identity check using Aadhaar, usually with a one-time password or a fingerprint. | ആധാർ ഉപയോഗിച്ചുള്ള ഇലക്ട്രോണിക് തിരിച്ചറിയൽ പരിശോധന. സാധാരണ ഒറ്റത്തവണ പാസ്‌വേഡ് (OTP) അല്ലെങ്കിൽ വിരലടയാളം ഉപയോഗിച്ചാണ് ചെയ്യുന്നത്. | needs human check |
| Land record | ഭൂമിയുടെ രേഖ | needs human check |
| The government paper that shows who owns the land. In Tamil Nadu it is called a patta. | ഭൂമി ആരുടേതാണെന്ന് കാണിക്കുന്ന സർക്കാർ രേഖ. തമിഴ്‌നാട്ടിൽ ഇതിനെ പട്ട എന്ന് വിളിക്കുന്നു. | needs human check |
| Farmer ID | Farmer ID (കർഷക തിരിച്ചറിയൽ നമ്പർ) | needs human check |
| A digital number for a farmer, linked to the land record. | ഭൂമിയുടെ രേഖയുമായി ബന്ധിപ്പിച്ച, കർഷകർക്കുള്ള ഡിജിറ്റൽ നമ്പർ. | needs human check |
| The 11-character code of your bank branch. It is printed in your passbook. | നിങ്ങളുടെ ബാങ്ക് ശാഖയുടെ 11 അക്ഷരങ്ങളും അക്കങ്ങളും ചേർന്ന കോഡ്. ഇത് പാസ്ബുക്കിൽ അച്ചടിച്ചിട്ടുണ്ട്. | needs human check |
| Tenant farmer | പാട്ടക്കർഷകർ | needs human check |
| Someone who farms land that belongs to another person. | മറ്റൊരാളുടെ ഭൂമിയിൽ കൃഷി ചെയ്യുന്നവർ. | needs human check |
| Class IV, Group D and multi-tasking staff | Class IV, Group D, മൾട്ടി ടാസ്കിങ് ജീവനക്കാർ | needs human check |
| Support staff in government offices, such as office helpers. | ഓഫീസ് സഹായികളെപ്പോലെ, സർക്കാർ ഓഫീസുകളിലെ സഹായ ജീവനക്കാർ. | needs human check |
| ASHA worker | ആശാ (ASHA) പ്രവർത്തകർ | needs human check |
| A trained health volunteer in the village or town. | ഗ്രാമത്തിലോ നഗരത്തിലോ പ്രവർത്തിക്കുന്ന, പരിശീലനം ലഭിച്ച ആരോഗ്യ വോളന്റിയർമാർ. | needs human check |
| Anganwadi | അങ്കണവാടി | needs human check |
| A government centre that cares for young children and mothers. | ചെറിയ കുട്ടികളെയും അമ്മമാരെയും പരിചരിക്കുന്ന സർക്കാർ കേന്ദ്രം. | needs human check |
| The health scheme for central government employees and pensioners. | കേന്ദ്ര സർക്കാർ ജീവനക്കാർക്കും പെൻഷൻകാർക്കുമുള്ള ആരോഗ്യ പദ്ധതി. | needs human check |
| Income certificate | വരുമാന സർട്ടിഫിക്കറ്റ് | needs human check |
| A government paper that states your family's yearly income. | നിങ്ങളുടെ കുടുംബത്തിന്റെ വാർഷിക വരുമാനം രേഖപ്പെടുത്തിയ സർക്കാർ രേഖ. | needs human check |
| Studies after Class 10. | ക്ലാസ് 10-ന് ശേഷമുള്ള പഠനം. | needs human check |
| OBC, EBC and DNT | OBC, EBC, DNT | needs human check |
| Other Backward Classes, Economically Backward Classes and De-notified Tribes. These are groups named by the government. | മറ്റ് പിന്നാക്ക വിഭാഗങ്ങൾ, സാമ്പത്തികമായി പിന്നാക്കം നിൽക്കുന്ന വിഭാഗങ്ങൾ, വിമുക്ത ഗോത്രങ്ങൾ. ഇവ സർക്കാർ നിശ്ചയിച്ച വിഭാഗങ്ങളാണ്. | needs human check |
| Merit scholarship | മെറിറ്റ് (Merit) സ്കോളർഷിപ്പ് | needs human check |
| A scholarship given for good marks or a good test result. | നല്ല മാർക്കിനോ പരീക്ഷയിലെ നല്ല ഫലത്തിനോ നൽകുന്ന സ്കോളർഷിപ്പ്. | needs human check |
| Welfare scholarship | ക്ഷേമ (Welfare) സ്കോളർഷിപ്പ് | needs human check |
| A scholarship for students from certain groups or low-income families. | ചില പ്രത്യേക വിഭാഗങ്ങളിലെയോ വരുമാനം കുറഞ്ഞ കുടുംബങ്ങളിലെയോ വിദ്യാർത്ഥികൾക്കുള്ള സ്കോളർഷിപ്പ്. | needs human check |
| Recognition of Prior Learning | മുൻപരിചയത്തിനുള്ള അംഗീകാരം (Recognition of Prior Learning) | needs human check |
| A test and a certificate for a skill you already learned at work or at home. | ജോലിയിലോ വീട്ടിലോ നിങ്ങൾ ഇതിനകം പഠിച്ച തൊഴിലിനുള്ള പരീക്ഷയും സർട്ടിഫിക്കറ്റും. | needs human check |
| Entry rule | പ്രവേശന നിയമം | needs human check |
| What you need before you can join a course, such as passing Class 8. | ഒരു കോഴ്സിൽ ചേരാൻ വേണ്ട യോഗ്യത. ഉദാഹരണത്തിന്, ക്ലാസ് 8 ജയിച്ചിരിക്കണം. | needs human check |

### Malayalam: Answers to tap

| English | Malayalam | Status |
|---|---|---|
| Under 18 | 18-ൽ താഴെ | needs human check |
| 18 to 35 | 18 മുതൽ 35 വരെ | needs human check |
| 36 to 59 | 36 മുതൽ 59 വരെ | needs human check |
| 60 to 69 | 60 മുതൽ 69 വരെ | needs human check |
| 70 or above | 70 അല്ലെങ്കിൽ അതിൽ കൂടുതൽ | needs human check |
| Daily-wage work | ദിവസക്കൂലിപ്പണി | needs human check |
| Small business | ചെറുകിട ബിസിനസ് | needs human check |
| Student | വിദ്യാർത്ഥി | needs human check |
| Unemployed | ജോലിയില്ല | needs human check |
| Other | മറ്റുള്ളവ | needs human check |
| Up to ₹1.2 lakh a year | വർഷത്തിൽ ₹1.2 ലക്ഷം വരെ | needs human check |
| about ₹10,000 a month or less | മാസം ഏകദേശം ₹10,000 അല്ലെങ്കിൽ അതിൽ കുറവ് | needs human check |
| ₹1.2 lakh to ₹2.5 lakh a year | വർഷത്തിൽ ₹1.2 ലക്ഷം മുതൽ ₹2.5 ലക്ഷം വരെ | needs human check |
| about ₹10,000 to ₹21,000 a month | മാസം ഏകദേശം ₹10,000 മുതൽ ₹21,000 വരെ | needs human check |
| ₹2.5 lakh to ₹4.5 lakh a year | വർഷത്തിൽ ₹2.5 ലക്ഷം മുതൽ ₹4.5 ലക്ഷം വരെ | needs human check |
| about ₹21,000 to ₹37,500 a month | മാസം ഏകദേശം ₹21,000 മുതൽ ₹37,500 വരെ | needs human check |
| ₹4.5 lakh to ₹8 lakh a year | വർഷത്തിൽ ₹4.5 ലക്ഷം മുതൽ ₹8 ലക്ഷം വരെ | needs human check |
| about ₹37,500 to ₹67,000 a month | മാസം ഏകദേശം ₹37,500 മുതൽ ₹67,000 വരെ | needs human check |
| Above ₹8 lakh a year | വർഷത്തിൽ ₹8 ലക്ഷത്തിൽ കൂടുതൽ | needs human check |
| more than about ₹67,000 a month | മാസം ഏകദേശം ₹67,000-ൽ കൂടുതൽ | needs human check |
| Health | ചികിത്സ | needs human check |
| Education | പഠനം | needs human check |
| Employment | ജോലി | needs human check |
| Housing | വീട് | needs human check |
| Rural (village) | ഗ്രാമം | needs human check |
| Urban (town or city) | നഗരം | needs human check |
| Skipped | ഒഴിവാക്കി | needs human check |

### Malayalam: Scheme facts (most important to check)

| English | Malayalam | Status |
|---|---|---|
| Pradhan Mantri Kisan Samman Nidhi | പ്രധാനമന്ത്രി കിസാൻ സമ്മാൻ നിധി | needs human check |
| Income support | വരുമാന സഹായം | needs human check |
| ₹6,000 a year for the family, paid into the bank in three parts of ₹2,000. | കുടുംബത്തിന് വർഷത്തിൽ ₹6,000. ഇത് ₹2,000 വീതം മൂന്ന് തവണയായി ബാങ്കിൽ എത്തും. | needs human check |
| Farming families who own farm land in their own name. | സ്വന്തം പേരിൽ കൃഷിഭൂമിയുള്ള കർഷക കുടുംബങ്ങൾക്ക്. | needs human check |
| The family owns land that is used for farming, and the land record is in the applicant's own name. | കൃഷിക്ക് ഉപയോഗിക്കുന്ന ഭൂമി കുടുംബത്തിന് സ്വന്തമായി ഉണ്ടായിരിക്കണം. ഭൂമിയുടെ രേഖ അപേക്ഷിക്കുന്ന ആളുടെ സ്വന്തം പേരിലായിരിക്കണം. | needs human check |
| 'Family' means husband, wife and children under 18. One family gets one payment. | ‘കുടുംബം’ എന്നാൽ ഭർത്താവ്, ഭാര്യ, 18 വയസ്സിൽ താഴെയുള്ള മക്കൾ എന്നിവരാണ്. ഒരു കുടുംബത്തിന് ഒരു സഹായം മാത്രം കിട്ടും. | needs human check |
| Village and town land both count, if it is really being farmed. | ശരിക്കും കൃഷി ചെയ്യുന്നുണ്ടെങ്കിൽ, ഗ്രാമത്തിലെ ഭൂമിയും നഗരത്തിലെ ഭൂമിയും കണക്കാക്കും. | needs human check |
| e-KYC (an Aadhaar identity check) must be completed. | e-KYC (ആധാർ ഉപയോഗിച്ചുള്ള തിരിച്ചറിയൽ പരിശോധന) പൂർത്തിയാക്കണം. | needs human check |
| Tenant farmers and farm workers who do not own the land. | സ്വന്തം ഭൂമിയില്ലാത്ത പാട്ടക്കർഷകർക്കും കർഷകത്തൊഴിലാളികൾക്കും കിട്ടില്ല. | needs human check |
| Families where someone paid income tax in the last assessment year. | കഴിഞ്ഞ അസസ്മെന്റ് വർഷത്തിൽ ആരെങ്കിലും ആദായ നികുതി അടച്ച കുടുംബങ്ങൾക്ക് കിട്ടില്ല. | needs human check |
| Families with a serving or retired government employee, except Class IV, Group D and multi-tasking staff. | ഇപ്പോൾ ജോലിയിലുള്ളതോ വിരമിച്ചതോ ആയ സർക്കാർ ജീവനക്കാരുള്ള കുടുംബങ്ങൾക്ക് കിട്ടില്ല. Class IV, Group D, മൾട്ടി ടാസ്കിങ് ജീവനക്കാർക്ക് ഇത് ബാധകമല്ല. | needs human check |
| Families with a pensioner who gets ₹10,000 or more a month, with the same exceptions. | മാസം ₹10,000 അല്ലെങ്കിൽ അതിൽ കൂടുതൽ പെൻഷൻ കിട്ടുന്ന ആളുള്ള കുടുംബങ്ങൾക്ക് കിട്ടില്ല. മുകളിൽ പറഞ്ഞ ജീവനക്കാർക്ക് ഇവിടെയും ഇത് ബാധകമല്ല. | needs human check |
| Families of practising doctors, engineers, lawyers, chartered accountants and architects. | ജോലി ചെയ്യുന്ന ഡോക്ടർ, എൻജിനീയർ, വക്കീൽ, ചാർട്ടേഡ് അക്കൗണ്ടന്റ്, ആർക്കിടെക്ട് എന്നിവരുടെ കുടുംബങ്ങൾക്ക് കിട്ടില്ല. | needs human check |
| Land bought or received after 1 February 2019, unless it was inherited after a death. | 2019 ഫെബ്രുവരി 1-ന് ശേഷം വാങ്ങിയതോ കിട്ടിയതോ ആയ ഭൂമിക്ക് കിട്ടില്ല. ഒരാളുടെ മരണശേഷം അവകാശമായി കിട്ടിയ ഭൂമിക്ക് ഇത് ബാധകമല്ല. | needs human check |
| Aadhaar card | ആധാർ കാർഡ് | needs human check |
| Bank account details (account number and IFSC), with the account linked to Aadhaar | ബാങ്ക് അക്കൗണ്ട് വിവരങ്ങൾ (അക്കൗണ്ട് നമ്പറും IFSC കോഡും). അക്കൗണ്ട് ആധാറുമായി ബന്ധിപ്പിച്ചിരിക്കണം | needs human check |
| Land record in your own name | സ്വന്തം പേരിലുള്ള ഭൂമിയുടെ രേഖ | needs human check |
| Farmer ID, needed for new applicants in many states. Ask if yours is one of them | Farmer ID (കർഷക തിരിച്ചറിയൽ നമ്പർ). പല സംസ്ഥാനങ്ങളിലും പുതിയ അപേക്ഷകർക്ക് ഇത് വേണം. നിങ്ങളുടെ സംസ്ഥാനത്ത് വേണോ എന്ന് ചോദിക്കുക | needs human check |
| Mobile number (helpful, not compulsory) | മൊബൈൽ നമ്പർ (ഉണ്ടെങ്കിൽ നല്ലത്, നിർബന്ധമല്ല) | needs human check |
| Farmer helpline | കർഷക ഹെൽപ്‌ലൈൻ | needs human check |
| The Cabinet has continued the scheme up to 2030-31. | കേന്ദ്ര മന്ത്രിസഭ ഈ പദ്ധതി 2030-31 വരെ നീട്ടിയിട്ടുണ്ട്. | needs human check |
| The scheme is only for farming families. | ഈ പദ്ധതി കർഷക കുടുംബങ്ങൾക്ക് മാത്രമാണ്. | needs human check |
| Ayushman Bharat PM-JAY | ആയുഷ്മാൻ ഭാരത് PM-JAY | needs human check |
| Ayushman Bharat Pradhan Mantri Jan Arogya Yojana | ആയുഷ്മാൻ ഭാരത് പ്രധാനമന്ത്രി ജൻ ആരോഗ്യ യോജന | needs human check |
| Health cover | ചികിത്സാ സഹായം | needs human check |
| Free hospital treatment up to ₹5 lakh a year for the family, at hospitals that are part of the scheme. | പദ്ധതിയിലുള്ള ആശുപത്രികളിൽ, കുടുംബത്തിന് വർഷത്തിൽ ₹5 ലക്ഷം വരെ സൗജന്യ ചികിത്സ. | needs human check |
| Low-income families on the government's list, and everyone aged 70 or above. | സർക്കാരിന്റെ പട്ടികയിലുള്ള, വരുമാനം കുറഞ്ഞ കുടുംബങ്ങൾക്കും 70 വയസ്സോ അതിൽ കൂടുതലോ ഉള്ള എല്ലാവർക്കും. | needs human check |
| Aged 70 or above: you can get the card whatever your income is. | 70 വയസ്സോ അതിൽ കൂടുതലോ ഉള്ളവർക്ക്: വരുമാനം എത്രയായാലും കാർഡ് കിട്ടും. | needs human check |
| Below 70: your family must be on the official list. It is based on a 2011 survey of living conditions and type of work, plus families added later. | 70 വയസ്സിൽ താഴെയുള്ളവർക്ക്: നിങ്ങളുടെ കുടുംബം ഔദ്യോഗിക പട്ടികയിൽ ഉണ്ടായിരിക്കണം. ജീവിതസാഹചര്യവും ജോലിയും നോക്കി 2011-ൽ നടത്തിയ സർവേയും പിന്നീട് ചേർത്ത കുടുംബങ്ങളും അടങ്ങിയതാണ് ഈ പട്ടിക. | needs human check |
| Families of ASHA and Anganwadi workers and helpers are also covered. | ആശാ (ASHA) പ്രവർത്തകരുടെയും അങ്കണവാടി ജീവനക്കാരുടെയും സഹായികളുടെയും കുടുംബങ്ങളും ഇതിൽ ഉൾപ്പെടും. | needs human check |
| Aadhaar e-KYC (an identity check) is needed to get the card. | കാർഡ് കിട്ടാൻ ആധാർ e-KYC (തിരിച്ചറിയൽ പരിശോധന) വേണം. | needs human check |
| Low income alone is not enough below age 70. If the family is not on the list, the card is not given. | 70 വയസ്സിൽ താഴെയുള്ളവർക്ക് വരുമാനം കുറവാണ് എന്നത് മാത്രം പോരാ. കുടുംബം പട്ടികയിൽ ഇല്ലെങ്കിൽ കാർഡ് കിട്ടില്ല. | needs human check |
| Treatment is free only at hospitals that have joined the scheme. | പദ്ധതിയിൽ ചേർന്ന ആശുപത്രികളിൽ മാത്രമാണ് ചികിത്സ സൗജന്യം. | needs human check |
| People aged 70 or above with another government health scheme such as CGHS must choose one. The choice cannot be changed back. | CGHS പോലെ മറ്റൊരു സർക്കാർ ആരോഗ്യ പദ്ധതിയുള്ള, 70 വയസ്സോ അതിൽ കൂടുതലോ ഉള്ളവർ രണ്ടിൽ ഒന്ന് തിരഞ്ഞെടുക്കണം. പിന്നീട് അത് മാറ്റാൻ കഴിയില്ല. | needs human check |
| Aadhaar card. For people aged 70 or above, this is the only document needed | ആധാർ കാർഡ്. 70 വയസ്സോ അതിൽ കൂടുതലോ ഉള്ളവർക്ക് ഈ ഒരു രേഖ മാത്രം മതി | needs human check |
| The mobile phone linked to your Aadhaar, for the one-time password | ഒറ്റത്തവണ പാസ്‌വേഡ് (OTP) കിട്ടാൻ, ആധാറുമായി ബന്ധിപ്പിച്ച മൊബൈൽ ഫോൺ | needs human check |
| Tamil Nadu | തമിഴ്‌നാട് | needs human check |
| Tamil Nadu also has the Chief Minister's Comprehensive Health Insurance Scheme (CMCHIS). Its website says the family income must be below ₹1.2 lakh a year, and asks for an income certificate, the family ration card and Aadhaar. | തമിഴ്‌നാട്ടിൽ മുഖ്യമന്ത്രിയുടെ സമഗ്ര ആരോഗ്യ ഇൻഷുറൻസ് പദ്ധതിയും (CMCHIS) ഉണ്ട്. കുടുംബ വരുമാനം വർഷത്തിൽ ₹1.2 ലക്ഷത്തിൽ താഴെയായിരിക്കണം എന്ന് അതിന്റെ വെബ്‌സൈറ്റ് പറയുന്നു. വരുമാന സർട്ടിഫിക്കറ്റും കുടുംബ റേഷൻ കാർഡും ആധാറും വേണം. | needs human check |
| PM-JAY helpline (free, 24 hours) | PM-JAY ഹെൽപ്‌ലൈൻ (സൗജന്യം, 24 മണിക്കൂറും) | needs human check |
| Cards are being issued now. | ഇപ്പോൾ കാർഡുകൾ നൽകുന്നുണ്ട്. | needs human check |
| People aged 70 or above qualify at any income (official). Below 70, the scheme is meant for poorer families, but there is no official income figure, so we use ₹2.5 lakh a year as our own cut-off. | 70 വയസ്സോ അതിൽ കൂടുതലോ ഉള്ളവർക്ക് വരുമാനം എത്രയായാലും അർഹതയുണ്ട് (ഔദ്യോഗിക നിയമം). 70 വയസ്സിൽ താഴെ, ഈ പദ്ധതി ദരിദ്ര കുടുംബങ്ങൾക്കുള്ളതാണ്. എന്നാൽ ഔദ്യോഗിക വരുമാന പരിധി ഇല്ല. അതുകൊണ്ട് വർഷത്തിൽ ₹2.5 ലക്ഷം എന്ന പരിധി ഞങ്ങൾ സ്വയം നിശ്ചയിച്ചതാണ്. | needs human check |
| Scholarships | സ്കോളർഷിപ്പുകൾ | needs human check |
| Scholarships on the National Scholarship Portal (NSP) | നാഷണൽ സ്കോളർഷിപ്പ് പോർട്ടലിലെ (NSP) സ്കോളർഷിപ്പുകൾ | needs human check |
| Education | വിദ്യാഭ്യാസം | needs human check |
| Money for studies, paid into the student's bank account. For example, ₹12,000 a year for selected Class 9 to 12 students, or for the first three years of college. | പഠനത്തിനുള്ള പണം വിദ്യാർത്ഥിയുടെ ബാങ്ക് അക്കൗണ്ടിൽ എത്തും. ഉദാഹരണത്തിന്, 9 മുതൽ 12 വരെ ക്ലാസുകളിൽ തിരഞ്ഞെടുക്കപ്പെട്ട വിദ്യാർത്ഥികൾക്കും കോളേജിലെ ആദ്യ മൂന്ന് വർഷങ്ങളിലും വർഷത്തിൽ ₹12,000 വീതം. | needs human check |
| School and college students from families below the income limit of each scholarship. | ഓരോ സ്കോളർഷിപ്പിന്റെയും വരുമാന പരിധിയിൽ താഴെയുള്ള കുടുംബങ്ങളിലെ സ്കൂൾ, കോളേജ് വിദ്യാർത്ഥികൾക്ക്. | needs human check |
| You are studying in a school, college or course that the scholarship accepts. | സ്കോളർഷിപ്പ് അംഗീകരിക്കുന്ന സ്കൂളിലോ കോളേജിലോ കോഴ്സിലോ ആയിരിക്കണം നിങ്ങൾ പഠിക്കുന്നത്. | needs human check |
| Family income is below the scholarship's limit. Examples: ₹2.5 lakh (post-matric, OBC/EBC/DNT), ₹3.5 lakh (NMMSS, Class 9 to 12), ₹4.5 lakh (PM-USP, college), ₹8 lakh (AICTE Pragati, for girls in technical degree courses). | കുടുംബ വരുമാനം സ്കോളർഷിപ്പിന്റെ പരിധിയിൽ താഴെയായിരിക്കണം. ഉദാഹരണങ്ങൾ: ₹2.5 ലക്ഷം (post-matric, OBC/EBC/DNT), ₹3.5 ലക്ഷം (NMMSS, 9 മുതൽ 12 വരെ ക്ലാസുകൾ), ₹4.5 ലക്ഷം (PM-USP, കോളേജ്), ₹8 ലക്ഷം (AICTE Pragati, സാങ്കേതിക ബിരുദ കോഴ്സുകളിലെ പെൺകുട്ടികൾക്ക്). | needs human check |
| Some scholarships also need good marks or a selection test. | ചില സ്കോളർഷിപ്പുകൾക്ക് നല്ല മാർക്കോ തിരഞ്ഞെടുപ്പ് പരീക്ഷയോ കൂടി വേണം. | needs human check |
| You need a One Time Registration (OTR) number from the portal before applying. | അപേക്ഷിക്കുന്നതിന് മുമ്പ് പോർട്ടലിൽ നിന്ന് One Time Registration (OTR) നമ്പർ എടുക്കണം. | needs human check |
| You can take one merit scholarship at a time. You may also apply for welfare scholarships if you meet their rules. | ഒരു സമയം ഒരു മെറിറ്റ് സ്കോളർഷിപ്പ് മാത്രമേ വാങ്ങാനാവൂ. നിയമങ്ങൾ പാലിക്കുന്നുണ്ടെങ്കിൽ ക്ഷേമ സ്കോളർഷിപ്പുകൾക്കും അപേക്ഷിക്കാം. | needs human check |
| The PM-USP college scholarship does not cover distance, correspondence or diploma courses. | PM-USP കോളേജ് സ്കോളർഷിപ്പ് വിദൂര പഠനം, തപാൽ പഠനം, ഡിപ്ലോമ കോഴ്സുകൾ എന്നിവയ്ക്ക് കിട്ടില്ല. | needs human check |
| Applications close on a fixed date. Each scholarship has its own last date. | അപേക്ഷകൾ ഒരു നിശ്ചിത തീയതിയിൽ അവസാനിക്കും. ഓരോ സ്കോളർഷിപ്പിനും അവസാന തീയതി വേറെയാണ്. | needs human check |
| Aadhaar number, or Aadhaar enrolment number | ആധാർ നമ്പർ, അല്ലെങ്കിൽ ആധാർ എൻറോൾമെന്റ് നമ്പർ | needs human check |
| A working mobile number, linked to Aadhaar | ആധാറുമായി ബന്ധിപ്പിച്ച, പ്രവർത്തിക്കുന്ന മൊബൈൽ നമ്പർ | needs human check |
| Bank account in the student's name, linked to Aadhaar | വിദ്യാർത്ഥിയുടെ പേരിലുള്ള, ആധാറുമായി ബന്ധിപ്പിച്ച ബാങ്ക് അക്കൗണ്ട് | needs human check |
| Family income certificate | കുടുംബ വരുമാന സർട്ടിഫിക്കറ്റ് | needs human check |
| Mark sheet of the last exam passed | അവസാനം ജയിച്ച പരീക്ഷയുടെ മാർക്ക് ലിസ്റ്റ് | needs human check |
| Caste or category certificate, only if it applies to you | ജാതി അല്ലെങ്കിൽ വിഭാഗ സർട്ടിഫിക്കറ്റ്, നിങ്ങൾക്ക് ബാധകമാണെങ്കിൽ മാത്രം | needs human check |
| Disability certificate, only if it applies to you | ഭിന്നശേഷി സർട്ടിഫിക്കറ്റ്, നിങ്ങൾക്ക് ബാധകമാണെങ്കിൽ മാത്രം | needs human check |
| NSP helpdesk (8 am to 8 pm, except government holidays) | NSP ഹെൽപ്‌ഡെസ്ക് (രാവിലെ 8 മുതൽ രാത്രി 8 വരെ, സർക്കാർ അവധി ദിവസങ്ങളിൽ ഇല്ല) | needs human check |
| NSP helpdesk email | NSP ഹെൽപ്‌ഡെസ്ക് ഇമെയിൽ | needs human check |
| For 2026-27, many scholarships on the portal close on 31 December 2026. Some have already closed. | 2026-27 വർഷത്തേക്ക്, പോർട്ടലിലെ പല സ്കോളർഷിപ്പുകളും 2026 ഡിസംബർ 31-ന് അവസാനിക്കും. ചിലത് ഇതിനകം അവസാനിച്ചു. | needs human check |
| The 2026-27 dates have probably passed. The portal opened on 1 June in 2026, so check it for the new dates. | 2026-27 വർഷത്തെ തീയതികൾ കഴിഞ്ഞിരിക്കാം. 2026-ൽ പോർട്ടൽ തുറന്നത് ജൂൺ 1-നാണ്. അതുകൊണ്ട് പുതിയ തീയതികൾ പോർട്ടലിൽ നോക്കുക. | needs human check |
| Scholarships are only for students. A parent can choose education as the need for a child. | സ്കോളർഷിപ്പുകൾ വിദ്യാർത്ഥികൾക്ക് മാത്രമാണ്. കുട്ടിക്കുവേണ്ടി മാതാപിതാക്കൾക്ക് പഠനം എന്ന ആവശ്യം തിരഞ്ഞെടുക്കാം. | needs human check |
| ₹8 lakh is the highest family income limit we found in the scholarship rules we read. | ഞങ്ങൾ വായിച്ച സ്കോളർഷിപ്പ് നിയമങ്ങളിൽ ഏറ്റവും ഉയർന്ന കുടുംബ വരുമാന പരിധി ₹8 ലക്ഷമാണ്. | needs human check |
| Pradhan Mantri Kaushal Vikas Yojana 4.0 | പ്രധാനമന്ത്രി കൗശൽ വികാസ് യോജന 4.0 | needs human check |
| Skill training | തൊഴിൽ പരിശീലനം | needs human check |
| Free short training for a job skill, with a certificate. Courses usually last 300 to 600 hours. | തൊഴിൽ പഠിക്കാൻ സൗജന്യ ഹ്രസ്വകാല പരിശീലനവും സർട്ടിഫിക്കറ്റും. കോഴ്സുകൾ സാധാരണ 300 മുതൽ 600 മണിക്കൂർ വരെയാണ്. | needs human check |
| Young people who have left school or college, or are out of work, and want to learn a job skill. | സ്കൂളോ കോളേജോ വിട്ട, അല്ലെങ്കിൽ ജോലിയില്ലാത്ത, ഒരു തൊഴിൽ പഠിക്കാൻ ആഗ്രഹിക്കുന്ന ചെറുപ്പക്കാർക്ക്. | needs human check |
| Age 15 to 45 for the short training courses. | ഹ്രസ്വകാല പരിശീലന കോഴ്സുകൾക്ക് പ്രായം 15 മുതൽ 45 വരെ. | needs human check |
| Age 18 to 59 to get a certificate for a skill you already have (called Recognition of Prior Learning). | നിങ്ങൾക്ക് ഇതിനകം അറിയാവുന്ന തൊഴിലിന് സർട്ടിഫിക്കറ്റ് കിട്ടാൻ പ്രായം 18 മുതൽ 59 വരെ. ഇതിന്റെ പേര് മുൻപരിചയത്തിനുള്ള അംഗീകാരം (Recognition of Prior Learning) എന്നാണ്. | needs human check |
| Indian citizen with a valid Aadhaar. | ഇന്ത്യൻ പൗരത്വവും സാധുവായ ആധാറും വേണം. | needs human check |
| You meet the entry rule of the course you choose, for example a school class passed. | തിരഞ്ഞെടുക്കുന്ന കോഴ്സിന്റെ പ്രവേശന നിയമം പാലിക്കണം. ഉദാഹരണത്തിന്, ഒരു നിശ്ചിത സ്കൂൾ ക്ലാസ് ജയിച്ചിരിക്കണം. | needs human check |
| People aged 60 or above. | 60 വയസ്സോ അതിൽ കൂടുതലോ ഉള്ളവർക്ക് കിട്ടില്ല. | needs human check |
| A certificate does not promise a job. | സർട്ടിഫിക്കറ്റ് കിട്ടിയതുകൊണ്ട് ജോലി ഉറപ്പില്ല. | needs human check |
| School or college certificate, if the course asks for one | സ്കൂൾ അല്ലെങ്കിൽ കോളേജ് സർട്ടിഫിക്കറ്റ്, കോഴ്സിന് അത് വേണമെങ്കിൽ | needs human check |
| This phase (4.0) was still running on 24 December 2026, but it may end soon. Ask the training centre if new courses are open before you travel. | ഈ ഘട്ടം (4.0) 2026 ഡിസംബർ 24-ന് നടക്കുന്നുണ്ടായിരുന്നു. എന്നാൽ ഇത് ഉടൻ അവസാനിച്ചേക്കാം. പോകുന്നതിന് മുമ്പ്, പുതിയ കോഴ്സുകളിൽ ചേരാമോ എന്ന് പരിശീലന കേന്ദ്രത്തിൽ ചോദിക്കുക. | needs human check |
| This phase (4.0) may have ended. Check the official site for a new phase before you travel. | ഈ ഘട്ടം (4.0) അവസാനിച്ചിരിക്കാം. പോകുന്നതിന് മുമ്പ്, പുതിയ ഘട്ടമുണ്ടോ എന്ന് ഔദ്യോഗിക വെബ്‌സൈറ്റിൽ നോക്കുക. | needs human check |
| Short training is for ages 15 to 45, and skill certification for ages 18 to 59. | ഹ്രസ്വകാല പരിശീലനം 15 മുതൽ 45 വരെ പ്രായമുള്ളവർക്കും തൊഴിൽ സർട്ടിഫിക്കറ്റ് 18 മുതൽ 59 വരെ പ്രായമുള്ളവർക്കുമാണ്. | needs human check |
| The scheme is for people who are out of work or want a job skill. | ജോലിയില്ലാത്തവർക്കോ ഒരു തൊഴിൽ പഠിക്കാൻ ആഗ്രഹിക്കുന്നവർക്കോ ഉള്ളതാണ് ഈ പദ്ധതി. | needs human check |

### Malayalam: Training and jobs: facts

| English | Malayalam | Status |
|---|---|---|
| Apprenticeship (PM-NAPS) | അപ്രന്റീസ്ഷിപ്പ് (PM-NAPS) | needs human check |
| Learn a job at a real workplace and earn a monthly stipend while you learn. For ages 14 to 35. | യഥാർത്ഥ ജോലിസ്ഥലത്ത് തൊഴിൽ പഠിക്കാം, പഠിക്കുമ്പോൾ മാസം സ്റ്റൈപ്പൻഡും കിട്ടും. പ്രായം 14 മുതൽ 35 വരെ. | needs human check |
| Jan Shikshan Sansthan (JSS) | ജൻ ശിക്ഷൺ സൻസ്ഥാൻ (JSS) | needs human check |
| Low-cost job training close to home, with flexible timings. Mainly for women, rural youth and low-income families. For ages 15 to 45. | വീടിനടുത്ത്, സൗകര്യമുള്ള സമയത്ത്, കുറഞ്ഞ ചെലവിൽ തൊഴിൽ പരിശീലനം. പ്രധാനമായും സ്ത്രീകൾക്കും ഗ്രാമങ്ങളിലെ യുവാക്കൾക്കും വരുമാനം കുറഞ്ഞ കുടുംബങ്ങൾക്കും. പ്രായം 15 മുതൽ 45 വരെ. | needs human check |
| National Career Service (NCS) | നാഷണൽ കരിയർ സർവീസ് (NCS) | needs human check |
| A free government service for job search, career advice and job fairs. NCS never charges a fee, so do not pay anyone who asks for one. | ജോലി തിരയാനും തൊഴിൽ ഉപദേശത്തിനും തൊഴിൽ മേളകൾക്കുമുള്ള സൗജന്യ സർക്കാർ സേവനം. NCS ഒരിക്കലും ഫീസ് വാങ്ങില്ല. അതുകൊണ്ട് പണം ചോദിക്കുന്ന ആർക്കും കൊടുക്കരുത്. | needs human check |
| Krishi Vigyan Kendra (KVK) | കൃഷി വിജ്ഞാൻ കേന്ദ്രം (KVK) | needs human check |
| Farm science centres that train farmers in better farming methods. Ask your agriculture office where the nearest one is. | മെച്ചപ്പെട്ട കൃഷിരീതികളിൽ കർഷകർക്ക് പരിശീലനം നൽകുന്ന കൃഷിശാസ്ത്ര കേന്ദ്രങ്ങൾ. ഏറ്റവും അടുത്തുള്ളത് എവിടെയാണെന്ന് കൃഷി ഓഫീസിൽ ചോദിക്കുക. | needs human check |
| SWAYAM online courses | SWAYAM ഓൺലൈൻ കോഴ്സുകൾ | needs human check |
| Free online courses from Class 9 to post-graduation. The course is free, but the certificate exam has a fee. | ക്ലാസ് 9 മുതൽ ബിരുദാനന്തര ബിരുദം വരെയുള്ള സൗജന്യ ഓൺലൈൻ കോഴ്സുകൾ. കോഴ്സ് സൗജന്യമാണ്, എന്നാൽ സർട്ടിഫിക്കറ്റ് പരീക്ഷയ്ക്ക് ഫീസുണ്ട്. | needs human check |
