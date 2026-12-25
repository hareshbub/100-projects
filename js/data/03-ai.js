/* Department 03 — Artificial Intelligence & Machine Learning */
(function () {
  'use strict';
  window.HundredProjects.addProjects('ai', [
    {
      id: 'ai-01',
      title: 'Spam Message Classifier',
      category: 'Natural Language Processing',
      difficulty: 'Intermediate',
      duration: '6–8 hrs',
      statement: 'Train a text classifier that separates spam from legitimate SMS messages, evaluate it honestly and deploy it as an interactive demo.',
      outcome: 'A Gradio demo on Hugging Face Spaces that labels new messages with a confidence score, plus an evaluation report with errors and limits.',
      goal: 'train, evaluate and deploy a spam classifier that shows how text is turned into features and why honest error analysis matters',
      challenge: 'handling class imbalance and misleading accuracy so the classifier is judged on the spam it catches and the real messages it wrongly blocks',
      careers: ['Machine learning engineer', 'NLP analyst', 'Trust and safety technologist'],
      intro: {
        simple: 'You will teach a computer to recognise spam messages using a labelled dataset, then build a small web demo where anyone can type a message and see the prediction.',
        problem: 'Unwanted messages waste attention and carry scams, but simple keyword rules miss new wording and block legitimate messages.',
        beneficiaries: 'Mobile users, messaging platforms and trust-and-safety teams that need a first filter before human review.',
        create: 'A cleaned text dataset, a trained TF-IDF plus logistic regression pipeline, an evaluation notebook with a confusion matrix and error review, and a working Gradio app on Hugging Face Spaces.'
      },
      eli5: [
        'Imagine a pile of letters. Some are from friends and some are from people trying to sell you a mystery prize.',
        'You read lots of letters and point out words that often appear in the tricky ones, like free, urgent or claim now.',
        'The computer learns which mix of words usually means spam. Then it reads a new letter and guesses which pile it belongs in.',
        'You check its mistakes. Sometimes it blocks a real letter, which is worse than letting one advert through, so you tune it carefully.'
      ],
      concepts: [
        C('Text vectorisation', 'Turning sentences into numeric feature vectors, for example with TF-IDF weights.', 'Machine-learning models need numbers, and TF-IDF highlights words that are distinctive to spam or normal messages.', 'Search engines, spam filters and document classifiers all convert text into vectors.'),
        C('Precision and recall', 'Precision measures how many predicted spam messages were truly spam; recall measures how many real spam messages were caught.', 'Accuracy alone looks high when spam is rare, so both measures are needed to judge the filter properly.', 'Fraud detection, medical screening and content moderation teams balance these trade-offs daily.'),
        C('Train, validation and test splits', 'Separating data so the model is tested on messages it has never seen during training or tuning.', 'It prevents overfitting and gives an honest estimate of how the classifier will behave on new messages.', 'Every credible machine-learning workflow uses held-out evaluation data.')
      ],
      technologies: [
        C('scikit-learn', 'A Python library offering ready-made models and text feature extractors.', 'It provides TF-IDF vectorisation and logistic regression in a few lines, letting you focus on data and evaluation.', 'Industry analysts and researchers use scikit-learn for tabular and text baselines.'),
        C('Gradio', 'A Python library that builds interactive web interfaces for models.', 'It turns your trained classifier into a simple demo friends and teachers can try in a browser.', 'Hugging Face Spaces hosts thousands of Gradio demos for models and research prototypes.'),
        C('Hugging Face Spaces', 'A free hosting platform for machine-learning demos.', 'It gives your project a public, shareable URL with logs and version history.', 'AI teams publish demos and prototypes on Spaces for feedback and portfolios.')
      ],
      frameworks: ['scikit-learn', 'Gradio', 'Hugging Face Spaces', 'pandas'],
      tools: ['Google Colab', 'UCI SMS Spam Collection dataset or similar', 'Gradio', 'Hugging Face Spaces'],
      scope: {
        startingPoint: 'A public labelled SMS spam dataset with a clear licence and at least 5,000 messages.',
        boundary: 'One binary classifier, one held-out test set, an error review and one Gradio demo. No large language model fine-tuning, multi-language support or production SMS gateway.',
        completion: 'The notebook runs end to end from a clean split, the report shows precision, recall, F1 and a confusion matrix on unseen data, at least five misclassifications are analysed, and the live demo returns sensible predictions for three test messages.'
      },
      stack: {
        recommended: ['scikit-learn TF-IDF + Logistic Regression', 'Google Colab', 'Gradio on Hugging Face Spaces'],
        alternatives: ['DistilBERT fine-tuning with Hugging Face Transformers', 'Teachable Machine text model for a no-code prototype'],
        rationale: 'The classical baseline trains in seconds, runs free and makes every evaluation concept visible; Gradio then packages it as a real, usable artifact.'
      },
      prompt: {
        analogy: 'sorting letters into friend mail and trickster mail by learning which words they tend to use',
        focus: 'Spend more effort on data splits, evaluation and error analysis than on model complexity. Treat false positives on real messages as especially costly.',
        checks: ['Confirm no message appears in more than one of the train, validation and test sets.', 'Recompute precision and recall from the confusion matrix and confirm they match the report.', 'Send three fresh messages through the deployed demo and verify the labels and confidence values are plausible.'],
        safeguard: 'uploading private text messages, connecting the demo to a live messaging service, or claiming the filter is production-ready',
        firstQuestion: 'What dataset will we use, and in this context is it worse to block a real message or to let a spam message through?',
        next: ['Compare with a small transformer model and discuss whether the extra complexity is justified.', 'Explore Agentic AI to add a human-approved message triage workflow.']
      }
    },
    {
      id: 'ai-02',
      title: 'Recyclable Waste Sorter',
      category: 'Computer Vision',
      difficulty: 'Beginner',
      duration: '4–6 hrs',
      statement: 'Train an image classifier that recognises common recyclable and non-recyclable items, then test how well it copes with real photos.',
      outcome: 'A browser-based image classifier that gives confidence scores for at least four waste categories, with a test log of successes and failures.',
      goal: 'create an image classifier that helps people sort everyday waste and learn where computer vision works well and where it breaks down',
      challenge: 'collecting varied training photos so the model handles lighting, backgrounds and crushed or partly hidden objects',
      careers: ['Computer vision associate', 'Sustainability technologist', 'No-code AI builder'],
      intro: {
        simple: 'You will show a web-based image model many photos of items such as plastic bottles, paper, cardboard and glass, then test whether it can sort new photos.',
        problem: 'Waste sorting rules are confusing, and contaminated recycling bins reduce the value of recyclable material.',
        beneficiaries: 'Households, school sustainability clubs and recycling educators who want a quick second opinion while learning.',
        create: 'A curated photo dataset, a trained image model from a webcam or upload, and a shareable project page that reports accuracy and common mistakes.'
      },
      eli5: [
        'Imagine teaching a little robot to put rubbish in the right bins. You show it lots of photos: bottles here, paper there.',
        'The robot does not see a bottle like you do. It sees patterns of colours and shapes and learns which patterns belong to which bin.',
        'Then you show it new photos it has never seen, like a bottle lying on grass or a squashed carton.',
        'You write down when it gets it right and when it gets confused, because every robot makes mistakes.'
      ],
      concepts: [
        C('Image classification', 'Assigning one label from a fixed set to a whole image.', 'It is the core task behind visual sorting, quality checks and many accessibility tools.', 'Photo apps use image classification to organise libraries and detect objects.'),
        C('Training data quality', 'The variety, balance and labelling accuracy of the example images a model learns from.', 'A model trained only on tidy studio photos fails on cluttered kitchen counters and poor lighting.', 'Teams building vision systems spend most of their time collecting and reviewing datasets.'),
        C('Model confidence', 'The model’s estimated probability for each class, useful as a hint but not a guarantee of correctness.', 'Confident wrong predictions happen, so users need to know when to double-check rather than trust blindly.', 'Medical imaging and safety systems combine confidence thresholds with human review.')
      ],
      technologies: [
        C('Teachable Machine', 'A no-code Google tool for training image, audio and pose models in the browser.', 'It makes image classification tangible within minutes and exports a shareable model without programming.', 'Teachers, designers and prototyping teams use it to test vision ideas quickly.'),
        C('TensorFlow.js or Gradio', 'Ways to run or host the trained model so others can upload a photo or use a webcam.', 'They turn your experiment into a usable demo that records real-world mistakes.', 'Web apps embed on-device models for instant camera-based experiences.')
      ],
      frameworks: ['Teachable Machine', 'TensorFlow.js', 'Gradio (alternative)'],
      tools: ['Teachable Machine', 'Phone camera', 'Google Sheets for test log', 'Canva or Google Sites for the project page'],
      scope: {
        startingPoint: 'Four waste categories and at least 30 varied photos per category, captured or collected with permission.',
        boundary: 'One image classifier with four classes, a 20-image unseen test set and a one-page report. No robotic arm, material sensor or claim of accurate recycling guidance for hazardous waste.',
        completion: 'The demo is shareable, it classifies a fresh set of 20 photos with accuracy recorded honestly per class, and the report names at least three failure patterns such as shiny plastic or cluttered backgrounds.'
      },
      stack: {
        recommended: ['Teachable Machine image project', 'TensorFlow.js export', 'Google Sites for the showcase page'],
        alternatives: ['Gradio + scikit-learn or PyTorch on Hugging Face Spaces', 'Google Colab with a small transfer-learning model'],
        rationale: 'Teachable Machine removes setup friction so you can concentrate on dataset variety and real-world testing, while still producing a deployable model.'
      },
      prompt: {
        analogy: 'teaching a little sorting robot by showing it lots of photos and then testing it with messy new ones',
        focus: 'Data collection and honest testing matter more than model choice. Never hide weak classes behind a single overall accuracy number.',
        checks: ['Train with an initial dataset, then add five deliberately difficult photos per class and retrain.', 'Test on 20 photos that were never used in training and record predictions in a sheet without editing results.', 'Ask two people to try the demo with items near them and note every confident mistake.'],
        safeguard: 'photographing other people’s belongings without permission, claiming the model can safely identify hazardous or e-waste, or publishing images with personal information',
        firstQuestion: 'Which four waste categories will you classify, and where will you collect varied photos for each?',
        next: ['Explore edge deployment with a microcontroller camera in Robotics & IoT.', 'Move to AI project 26 to train a model with a much larger, imbalanced dataset.']
      }
    },
    {
      id: 'ai-03',
      title: 'Customer Review Sentiment Lens',
      category: 'Applied NLP',
      difficulty: 'Intermediate',
      duration: '5–7 hrs',
      statement: 'Use a pre-trained sentiment model to analyse a batch of customer reviews, find recurring complaints and flag uncertain predictions for human review.',
      outcome: 'A working review analyser with a summary dashboard and a confidence threshold chosen from evidence, not guesswork.',
      goal: 'apply a pre-trained sentiment model to real review text and turn noisy predictions into useful, cautious customer insight',
      challenge: 'recognising sarcasm, mixed opinions and domain-specific words that make sentiment predictions unreliable',
      careers: ['Customer insights analyst', 'Conversational AI developer', 'Product operations analyst'],
      intro: {
        simple: 'You will feed public or synthetic customer reviews into an existing AI model, summarise whether they are positive, negative or neutral, and check where the model gets confused.',
        problem: 'Businesses receive hundreds of reviews but rarely read them systematically, and star ratings alone do not explain what customers actually praise or complain about.',
        beneficiaries: 'Product managers, customer experience teams, small business owners and consumers who rely on honest review summaries.',
        create: 'A CSV of at least 100 reviews, a Python or no-code workflow that adds sentiment and confidence scores, a small summary dashboard and a review of misclassified examples.'
      },
      eli5: [
        'Imagine reading a big box of letters from customers. Some are happy, some are grumpy and some say both good and bad things in one letter.',
        'A helper has already read millions of sentences and can guess whether a new sentence feels happy or grumpy.',
        'You ask the helper to sort your letters and tell you how sure it is about each one.',
        'When the helper is unsure, you put that letter in a special pile and read it yourself.'
      ],
      concepts: [
        C('Pre-trained models', 'Models already trained on large datasets that can be applied to new text with little or no extra training.', 'They make sentiment analysis possible in minutes without collecting millions of labelled examples.', 'Review platforms, social listening tools and inbox assistants rely on pre-trained language models.'),
        C('Confidence thresholds', 'A cut-off below which predictions are sent to a human instead of being trusted automatically.', 'It prevents the system from acting on weak guesses and gives you a measurable trade-off between coverage and accuracy.', 'Content moderation and fraud systems route low-confidence cases to reviewers.'),
        C('Aspect-based thinking', 'Separating opinions about different parts of an experience, such as delivery versus product quality.', 'A review can be positive overall yet contain a serious complaint, so one label per review hides useful detail.', 'Restaurant and e-commerce analytics often break feedback into aspects such as food, service and shipping.')
      ],
      technologies: [
        C('Hugging Face Transformers', 'An open library and model hub for using state-of-the-art language models with a few lines of code.', 'It gives you a reliable sentiment pipeline and lets you swap models for comparison.', 'Thousands of companies and researchers use Transformers for classification, summarisation and translation.'),
        C('Gradio or Streamlit', 'Python frameworks for building interactive data and model apps.', 'They make the analysis approachable for non-technical stakeholders and easy to share as a demo.', 'Data teams ship internal tools and prototypes with Streamlit and Gradio.')
      ],
      frameworks: ['Hugging Face Transformers', 'Gradio or Streamlit', 'pandas', 'Hugging Face Spaces'],
      tools: ['Google Colab', 'Hugging Face model hub (for example DistilBERT SST-2)', 'pandas', 'Gradio or Streamlit'],
      scope: {
        startingPoint: 'At least 100 public or synthetic reviews in English from one product category, with star ratings available for comparison.',
        boundary: 'One sentiment pipeline, comparison against star ratings, a confidence threshold and one summary view. No fine-tuning, aspect extraction model or automated replies to customers.',
        completion: 'The pipeline scores every review, agreement with star ratings is reported, a threshold is chosen with a stated reason, at least ten low-confidence or misclassified reviews are analysed, and the live demo lets a user paste a sentence and see the label with confidence.'
      },
      stack: {
        recommended: ['Hugging Face sentiment pipeline', 'Google Colab + pandas', 'Gradio on Hugging Face Spaces'],
        alternatives: ['Streamlit Community Cloud', 'No-code Airtable + Make + AI step for a lighter prototype'],
        rationale: 'A pre-trained model is the right level of abstraction for a first applied NLP project: you learn thresholding, error analysis and deployment without training from scratch.'
      },
      prompt: {
        analogy: 'a well-read helper who sorts customer letters into happy and grumpy piles and raises a hand when unsure',
        focus: 'Treat the model as fallible. Compare it with star ratings, inspect errors, and never present sentiment as a complete measure of customer feeling.',
        checks: ['Compare predicted sentiment with star ratings and compute agreement rate.', 'Identify ten false or low-confidence predictions and describe the language that confused the model.', 'Paste five hand-written test sentences including sarcasm and mixed opinions into the demo and record the outcomes.'],
        safeguard: 'sending confidential customer reviews to third-party services, making automated decisions about individuals, or using real reviews without respecting the source licence',
        firstQuestion: 'Which product category and review source will you analyse, and what decision do you hope the analysis will inform?',
        next: ['Compare two pre-trained models on the same sample and explain which is more suitable.', 'Explore Agentic AI to build a support triage assistant that uses these insights.']
      }
    },
    {
      id: 'ai-04',
      title: 'Handwritten Digit Recogniser',
      category: 'Deep Learning Foundations',
      difficulty: 'Intermediate',
      duration: '6–8 hrs',
      statement: 'Train a small neural network on handwritten digits, inspect where it fails and deploy a demo where you can draw your own number.',
      outcome: 'A trained digit classifier with an accuracy report, a confusion matrix, error gallery and a drawing canvas demo.',
      goal: 'train and evaluate a small neural network that recognises handwritten digits and understand what accuracy numbers really hide',
      challenge: 'preparing image data correctly and diagnosing confusions such as 4 versus 9 instead of only chasing a higher headline score',
      careers: ['Machine learning engineer', 'Computer vision developer', 'Data scientist'],
      intro: {
        simple: 'You will use the classic MNIST dataset of handwritten numbers to train a small neural network, then build a canvas where you draw a digit and see what the model thinks.',
        problem: 'Handwriting varies enormously between people, and digit recognition is a clear, bounded problem for learning how neural networks see and where they stumble.',
        beneficiaries: 'Students learning deep learning, developers building form digitisation and anyone curious about how image models fail.',
        create: 'A Colab notebook that loads and normalises images, trains a compact neural network, evaluates on a held-out test set and exports the model for a draw-and-predict Gradio app.'
      },
      eli5: [
        'Think of how you learned to recognise the number seven even when it is messy or slanted. You saw lots of examples.',
        'A neural network is like a big machine with tiny dials. At first it guesses randomly.',
        'Each time it sees a handwritten number, it compares its guess with the right answer and turns the dials a tiny bit.',
        'After many rounds it becomes good, but it still mixes up numbers that look alike, like a messy four and a nine.'
      ],
      concepts: [
        C('Neural networks', 'Layers of simple mathematical units that learn patterns by adjusting weights during training.', 'They automatically learn useful visual features from pixels, unlike hand-written rules.', 'Neural networks power handwriting recognition, speech transcription and image search.'),
        C('Training and validation loss', 'Measures of how wrong the model is on data it learns from versus data it has not seen.', 'Watching both curves tells you whether the model is learning or simply memorising the training set.', 'Machine-learning engineers monitor loss curves to tune models and detect overfitting.'),
        C('Confusion matrix', 'A table showing which true classes are predicted as which other classes.', 'It reveals specific weaknesses, such as confusing 9s with 4s, that one overall accuracy score hides.', 'Quality teams use confusion matrices in medical screening, fraud detection and speech recognition.')
      ],
      technologies: [
        C('TensorFlow / Keras', 'A widely used deep-learning framework with high-level building blocks for neural networks.', 'Keras makes defining and training a small image classifier clear and concise.', 'TensorFlow powers recommendation, vision and forecasting systems in many industries.'),
        C('Google Colab', 'A free cloud notebook with optional GPU access.', 'It runs training quickly and keeps code, charts and explanations together in one shareable document.', 'Researchers and students use Colab for experiments and teaching.'),
        C('Gradio', 'A library for building browser demos of machine-learning models.', 'It provides a drawing canvas and lets you share the trained model with anyone.', 'Model demos on Hugging Face Spaces are often built with Gradio.')
      ],
      frameworks: ['TensorFlow / Keras', 'Gradio', 'NumPy', 'Matplotlib'],
      tools: ['Google Colab', 'MNIST dataset', 'Gradio', 'Hugging Face Spaces or a local Gradio share link'],
      scope: {
        startingPoint: 'The standard MNIST dataset loaded through Keras, with a fixed train, validation and test split.',
        boundary: 'One compact neural network, one training run with a validation check, an error gallery and one drawing demo. No convolutional architecture search, generative models or real-world form digitisation.',
        completion: 'Test accuracy on unseen MNIST digits is at least 97%, the confusion matrix highlights the weakest digit pairs, the drawing demo predicts at least seven of ten hand-drawn digits correctly after matching the training preprocessing, and the report explains the difference between test accuracy and demo performance.'
      },
      stack: {
        recommended: ['TensorFlow / Keras', 'Google Colab', 'Gradio drawing demo'],
        alternatives: ['PyTorch with a small CNN', 'Teachable Machine for a no-code visual prototype'],
        rationale: 'Keras keeps the first neural network readable line by line, while the drawing demo exposes the gap between tidy benchmark images and messy real input.'
      },
      prompt: {
        analogy: 'learning to read messy handwritten numbers by seeing many examples and adjusting tiny dials after every guess',
        focus: 'Explain each layer and metric in plain language. The drawing demo matters because it exposes domain shift between MNIST and real pen strokes.',
        checks: ['Confirm the test set was never used for training or model selection.', 'Inspect the confusion matrix and display at least six misclassified test images.', 'Draw each digit zero to nine once in the demo and compare results before and after matching MNIST-style centring and inversion.'],
        safeguard: 'uploading photos of real handwritten documents containing personal data, or claiming the demo can read arbitrary forms or cheques',
        firstQuestion: 'What is your current comfort with Python, so I can decide how much of the neural network to explain before we build it?',
        next: ['Extend the model to recognise letters from the EMNIST dataset.', 'Explore Embedded AI in Robotics & IoT to run a tiny vision model on a microcontroller.']
      }
    },
    {
      id: 'ai-05',
      title: 'Job Description Match Auditor',
      category: 'Responsible AI',
      difficulty: 'Advanced',
      duration: '8–10 hrs',
      statement: 'Build an embedding-based tool that scores synthetic CVs against a job description, then audit whether irrelevant identity signals change the ranking.',
      outcome: 'A match-scoring demo, a counterfactual fairness audit and a written recommendation on where human judgement must remain in the loop.',
      goal: 'build and critically audit a job-match scoring tool to understand how AI rankings can be gamed or biased by irrelevant details',
      challenge: 'designing a meaningful audit with synthetic data when there is no single accepted definition of fairness in hiring',
      careers: ['Responsible AI analyst', 'Machine learning engineer', 'HR technology consultant'],
      intro: {
        simple: 'You will create a tool that compares made-up CVs with a job advert and ranks how well they match. Then you will test whether changing a name or a hobby changes the score.',
        problem: 'Automated CV screening promises speed but can quietly penalise qualified people because of names, career gaps, school prestige or wording differences.',
        beneficiaries: 'Recruiters, job seekers, HR technology builders and policymakers who need to understand the limits of automated matching.',
        create: 'A synthetic CV dataset, a sentence-embedding similarity scorer in a notebook or simple app, a counterfactual test suite and an audit report with five findings.'
      },
      eli5: [
        'Imagine a helper who matches children to after-school clubs by reading their sign-up cards and the club description.',
        'The helper turns each card into a list of what it is about and checks which list is closest to the club’s list.',
        'Now imagine some cards mention a child’s favourite colour or where their family lives. Those things should not matter for chess club.',
        'You swap those details on copies of the same card and see if the helper’s answer changes. If it does, the helper needs fixing.'
      ],
      concepts: [
        C('Sentence embeddings', 'Numeric vectors that represent the meaning of sentences or documents so similar texts sit close together.', 'They allow matching by meaning rather than exact keyword overlap between a CV and a job advert.', 'Semantic search, recommendation engines and resume-matching products use embeddings.'),
        C('Counterfactual testing', 'Changing one attribute, such as a name, while keeping everything else equal and observing whether the output changes.', 'It is a concrete way to detect whether irrelevant information influences a ranking.', 'Fairness auditors use counterfactual tests on credit, hiring and pricing models.'),
        C('Automation bias', 'The tendency of people to trust a computer’s ranking more than their own judgement.', 'Even a reasonably accurate scorer can cause harm if recruiters treat it as an objective verdict.', 'Aviation and clinical decision-support research studies how operators over-rely on automated advice.')
      ],
      technologies: [
        C('Sentence-Transformers', 'A Python library for loading embedding models such as all-MiniLM-L6-v2.', 'It converts CV text and job descriptions into comparable vectors with only a few lines of code.', 'Semantic search engines and matching platforms use sentence-transformer models widely.'),
        C('Streamlit or Gradio', 'Frameworks for turning a Python script into an interactive web app.', 'They let a reviewer paste a CV, see the match score and inspect which sections contributed most.', 'Internal AI prototypes and audit demonstrations are frequently shared as Streamlit or Gradio apps.'),
        C('Synthetic CV generator', 'A script or spreadsheet template that creates realistic but fictional candidate profiles.', 'It provides complete control over attributes so you can test for bias without using real applicants’ data.', 'Privacy-preserving test data is standard practice in HR technology evaluation.')
      ],
      frameworks: ['Sentence-Transformers', 'Streamlit or Gradio', 'scikit-learn for similarity metrics', 'Fairlearn concepts for audit framing'],
      tools: ['Google Colab', 'all-MiniLM-L6-v2 or similar embedding model', 'Hugging Face Spaces', 'Google Sheets for audit tracking'],
      scope: {
        startingPoint: 'One realistic fictional job advert and at least 20 synthetic candidate profiles with controlled variations in names, schools, career gaps and hobbies.',
        boundary: 'Similarity scoring, counterfactual tests and a written audit only. No real applicant data, no automated rejection decisions and no claim to certify fairness.',
        completion: 'The demo produces reproducible scores for every synthetic CV, the audit tests at least three counterfactual attributes across ten candidate pairs, results are reported honestly even when no bias is found, and the report lists five concrete limitations and recommended human safeguards.'
      },
      stack: {
        recommended: ['sentence-transformers (MiniLM)', 'Google Colab', 'Streamlit or Gradio', 'Synthetic CVs generated from a spreadsheet'],
        alternatives: ['OpenAI or Cohere embeddings API', 'TF-IDF cosine similarity as a transparent non-AI baseline'],
        rationale: 'The open MiniLM model runs free in Colab or Spaces, and comparing it with TF-IDF helps separate effects caused by semantic embeddings from effects caused by wording alone.'
      },
      prompt: {
        analogy: 'matching children to clubs by what their sign-up cards are about, then swapping favourite colours to see if the helper’s answer unfairly changes',
        focus: 'This is an audit project, not a hiring product. Use only synthetic data, look for harms in both directions, and state clearly when evidence is inconclusive.',
        checks: ['Run the same ten CVs through the scorer twice and confirm identical similarity scores.', 'Swap one counterfactual attribute at a time and record score deltas in a table before interpreting them.', 'Compare embedding scores with a TF-IDF baseline on the same pairs and explain any large disagreements.'],
        safeguard: 'using real CVs or applicant names, deploying the scorer to make or influence real hiring decisions, or describing the tool as bias-free',
        firstQuestion: 'Which fictional role will we use, and which three identity or background attributes should definitely not affect a candidate’s match score?',
        next: ['Test a second embedding model and compare audit outcomes.', 'Explore Enterprise Technology to design human-in-the-loop approval for HR workflows.']
      }
    },
    {
      id: 'ai-06',
      title: 'Plant Leaf Doctor',
      category: 'Computer Vision',
      difficulty: 'Intermediate',
      duration: '6–8 hrs',
      statement: 'Train a leaf-image classifier for common plant diseases, then evaluate it on realistic photos and document where it should not be trusted.',
      outcome: 'A shareable plant-disease classifier with per-class accuracy, a failure gallery and a clear usage-limits card.',
      goal: 'build a practical leaf-disease classifier and show that honest per-class evaluation matters more than an impressive demo',
      challenge: 'dealing with imbalanced disease classes and photos that differ from the clean laboratory images in the training set',
      careers: ['Agricultural technologist', 'Machine learning associate', 'Computer vision analyst'],
      intro: {
        simple: 'You will use photos of healthy and diseased leaves to train a classifier, test it on new images and explain what gardeners can and cannot conclude from its predictions.',
        problem: 'Plant diseases reduce harvests, and expert advice is not always nearby, but a wrong automated diagnosis can lead to wasted treatments.',
        beneficiaries: 'Home gardeners, school garden clubs and agricultural students who want a learning aid that is honest about uncertainty.',
        create: 'A labelled leaf-image dataset, a transfer-learned or Teachable Machine classifier, a per-class evaluation table and a one-page guidance card for safe use.'
      },
      eli5: [
        'Leaves can get sick, just like people. Some get brown spots, some turn yellow and some get white powder on them.',
        'You show a computer many pictures of healthy and sick leaves so it learns the patterns.',
        'Then you test it with new pictures it has never seen. Some diseases are easy to spot, and some look very similar.',
        'The computer says what it thinks and how sure it is. But a gardener still checks the plant, because a photo can be blurry or the plant may have two problems at once.'
      ],
      concepts: [
        C('Transfer learning', 'Reusing a model already trained on a large image dataset and fine-tuning or adapting it to a new task.', 'It achieves strong accuracy with a few hundred leaf photos instead of millions.', 'Most real-world vision teams start from pre-trained backbones such as MobileNet or ResNet.'),
        C('Class imbalance', 'When some categories have far more examples than others.', 'A model can score highly by ignoring rare diseases, so per-class recall and balanced sampling matter.', 'Fraud and rare-disease detection face severe class imbalance.'),
        C('Distribution shift', 'When real-world inputs differ from the data a model was trained on.', 'Leaf photos taken in a garden with soil, shadows and multiple leaves behave differently from studio images.', 'Speech recognition and medical imaging both lose accuracy when deployment conditions differ from training.')
      ],
      technologies: [
        C('Teachable Machine or TensorFlow/Keras', 'Tools for training an image classifier from labelled examples.', 'They provide two routes: a quick no-code model or a more controlled transfer-learning workflow.', 'Prototyping teams start no-code and move to custom training when evaluation demands it.'),
        C('PlantVillage dataset', 'A public dataset of labelled plant leaf images covering healthy and diseased classes.', 'It supplies enough images for a credible multi-class project without field collection.', 'Agricultural AI researchers use it as a benchmark and starting point.')
      ],
      frameworks: ['TensorFlow / Keras (MobileNetV2)', 'Teachable Machine (alternative)', 'Gradio or TensorFlow.js'],
      tools: ['Google Colab or Teachable Machine', 'PlantVillage dataset (filtered to one crop)', 'Gradio', 'Google Sheets for test log'],
      scope: {
        startingPoint: 'One crop, four to six classes including healthy, with a public leaf dataset and a collection of at least 15 new test photos taken in realistic conditions.',
        boundary: 'One crop and a small set of classes, a held-out test set plus real-photo stress test, and a guidance card. No treatment prescriptions, pesticide recommendations or multi-crop diagnosis.',
        completion: 'Per-class recall is reported on unseen data, overall accuracy is at least 80% on the curated test set, real-photo results are compared honestly with curated results, and the guidance card states three situations where the tool must not be used.'
      },
      stack: {
        recommended: ['TensorFlow / Keras with MobileNetV2', 'Google Colab', 'PlantVillage dataset', 'Gradio demo'],
        alternatives: ['Teachable Machine for a no-code build', 'Hugging Face image classification pipeline'],
        rationale: 'MobileNet transfer learning is small enough for free Colab and teaches a professional pattern, while Gradio makes the limitations visible alongside the prediction.'
      },
      prompt: {
        analogy: 'teaching a helper to spot sick leaves from photos, then checking how it does on messy garden pictures instead of tidy studio ones',
        focus: 'Never recommend treatments. Measure per-class performance, keep an untouched test set, and make the gap between curated and real photos a headline finding.',
        checks: ['Verify the test split uses distinct leaf images and no duplicates from training.', 'Print per-class precision, recall and support and identify the weakest class.', 'Photograph five extra leaves under different lighting and backgrounds and compare predictions with careful visual inspection.'],
        safeguard: 'advising real pesticide or treatment decisions, claiming to diagnose all plant problems, or uploading photos from other people’s gardens without consent',
        firstQuestion: 'Which crop and four to six leaf conditions will you focus on, and do you have real leaves available for stress testing?',
        next: ['Add Grad-CAM visual explanations to see which leaf regions drive predictions.', 'Explore Robotics & IoT to combine the model with a camera-equipped plant monitor.']
      }
    },
    {
      id: 'ai-07',
      title: 'Movie Recommendation Playground',
      category: 'Recommender Systems',
      difficulty: 'Intermediate',
      duration: '6–8 hrs',
      statement: 'Build a content-based movie recommender that suggests similar films from plot, genre and metadata, then evaluate whether the suggestions make sense.',
      outcome: 'An interactive recommender app that explains why each film was suggested, plus an evaluation table showing strengths and blind spots.',
      goal: 'build a recommender that suggests relevant movies and explains its choices, while exposing the limits of similarity-based recommendations',
      challenge: 'combining text descriptions, genres and ratings without letting popular blockbusters crowd out every other film',
      careers: ['Recommendation systems engineer', 'Data scientist', 'Product personalisation analyst'],
      intro: {
        simple: 'You will create an app where you choose a film and it suggests similar movies based on what the film is about, its genres and other details.',
        problem: 'Large catalogues overwhelm viewers, and simple popularity lists keep showing the same famous titles instead of helping people discover something fitting.',
        beneficiaries: 'Film clubs, streaming product teams and anyone learning how recommendation systems turn data into suggestions.',
        create: 'A cleaned movie metadata table, a TF-IDF content-similarity model, a Gradio or Streamlit interface with explanations and an evaluation of ten sample queries.'
      },
      eli5: [
        'Imagine a friend who knows lots of films. You say you liked a film about a robot learning to make friends.',
        'Your friend thinks of other films that are also about robots or friendship and tells you why each one matches.',
        'A recommender does something similar with numbers. It turns each film description into a list of important words and finds films with similar lists.',
        'Sometimes it gets it wrong, like suggesting a scary robot film when you wanted a friendly one. You check the suggestions and improve the recipe.'
      ],
      concepts: [
        C('Content-based filtering', 'Recommending items similar to one a user likes, based on item features rather than other users’ behaviour.', 'It works from day one with no user history and makes each recommendation easy to explain.', 'News apps and streaming services use content similarity to suggest related articles and titles.'),
        C('TF-IDF similarity', 'Weighting words by how distinctive they are to a document and comparing vectors with cosine similarity.', 'It surfaces films sharing distinctive themes and mood words rather than only generic words like story.', 'Search engines and document recommendation tools use TF-IDF and cosine similarity.'),
        C('Offline evaluation', 'Judging recommendations with proxies such as genre overlap, diversity or human ratings on a fixed query set.', 'Without evaluation, a recommender can feel plausible while repeatedly surfacing irrelevant or overly similar hits.', 'Recommendation teams run offline evaluations before controlled online experiments.')
      ],
      technologies: [
        C('scikit-learn', 'A Python library with TF-IDF vectorisers and cosine similarity functions.', 'It delivers a transparent content-based recommender in a few lines and supports quick experiments.', 'Data scientists use scikit-learn for text-based recommenders and baselines.'),
        C('Streamlit or Gradio', 'App frameworks for interactive Python demos.', 'They let users pick a movie, adjust the number of suggestions and see an explanation for every result.', 'Product teams prototype recommendation interfaces with these tools.')
      ],
      frameworks: ['scikit-learn', 'Streamlit or Gradio', 'pandas', 'TMDB or MovieLens metadata'],
      tools: ['Google Colab', 'TMDB 5000 movies dataset or MovieLens metadata', 'Streamlit or Gradio', 'Hugging Face Spaces or Streamlit Community Cloud'],
      scope: {
        startingPoint: 'A public movie metadata dataset with titles, genres, overviews and vote averages, cleaned to one row per movie.',
        boundary: 'Content-based recommendations from a single chosen movie, with genre and overview features, ten evaluation queries and an explanation view. No collaborative filtering, user accounts, or use of copyrighted posters without permission.',
        completion: 'The app returns five recommendations for any valid title, every suggestion shows at least one plain-language reason, ten sample queries are rated for relevance in a table, and limitations such as popularity skew are discussed with evidence.'
      },
      stack: {
        recommended: ['scikit-learn TF-IDF + cosine similarity', 'pandas in Colab', 'Streamlit or Gradio'],
        alternatives: ['Sentence-transformers embeddings for semantic similarity', 'Surprise library for collaborative filtering as a later extension'],
        rationale: 'TF-IDF is interpretable: you can show which shared terms drove a recommendation, which makes evaluation and learning far richer than an opaque model.'
      },
      prompt: {
        analogy: 'a film-loving friend who recommends movies by finding other films with a similar list of important story words',
        focus: 'Every recommendation must be explainable. Keep a fixed evaluation set of queries and record honest relevance ratings instead of only showcasing good results.',
        checks: ['Choose ten diverse movies and rate the top five recommendations for each as relevant, partially relevant or irrelevant.', 'Check that the same movie never appears in its own recommendation list.', 'Test two movies with nearly identical genres but different tones and confirm overview text meaningfully changes the results.'],
        safeguard: 'scraping a streaming service, downloading copyrighted poster images for a public app, or claiming recommendations reflect a user’s personal taste from one choice',
        firstQuestion: 'Which movie do you want the recommender to perform well on first, and what makes a recommendation feel relevant to you?',
        next: ['Hybridise content similarity with movie ratings and compare the lists.', 'Explore Data Science to present recommendation quality in a stakeholder dashboard.']
      }
    },
    {
      id: 'ai-08',
      title: 'Voice Command Recogniser',
      category: 'Speech & Audio AI',
      difficulty: 'Intermediate',
      duration: '6–8 hrs',
      statement: 'Train an audio classifier that recognises a handful of spoken commands and test how background noise and microphone choice affect accuracy.',
      outcome: 'A browser demo that reacts to four or five spoken commands, plus a noise robustness report and confusion matrix.',
      goal: 'build a small voice-command recogniser that responds reliably to a few words and documents how real-world noise changes performance',
      challenge: 'collecting varied voice samples and keeping the model accurate when speakers, microphones and background noise change',
      careers: ['Speech ML engineer', 'Voice interface designer', 'Edge AI developer'],
      intro: {
        simple: 'You will collect short recordings of yourself and others saying a few commands such as yes, no, stop and go, then train a model that recognises them from a microphone.',
        problem: 'Voice interfaces only feel magical when they work for different voices and environments; small demo models often fail as soon as the room gets noisy.',
        beneficiaries: 'Accessibility developers, makers building hands-free controls and students exploring audio machine learning.',
        create: 'A labelled command dataset, an audio classifier built with Teachable Machine or YAMNet transfer learning, a browser demo and a structured noise test log.'
      },
      eli5: [
        'Sound is like a wiggly line that your microphone draws when you speak. Each word makes a different wiggle.',
        'You record lots of people saying the same few words so the computer can learn each wiggle pattern.',
        'Then you say a word to the computer and it guesses which pattern it heard.',
        'You test it in a quiet room and with a fan or music on, and you notice when it gets confused.'
      ],
      concepts: [
        C('Audio spectrograms', 'Visual representations of sound that show frequency energy changing over time.', 'Most speech and sound models learn from spectrograms because they capture both pitch and timing patterns.', 'Speech recognition, music tagging and noise monitoring all use spectrogram features.'),
        C('Speaker and environment variation', 'Differences in voice, accent, microphone and background noise between training and real use.', 'A model trained only on one person in a quiet room fails quickly for other speakers and settings.', 'Voice assistants are evaluated across accents, devices and noisy environments before release.'),
        C('False triggers', 'Times the system reacts to a word that was not actually commanded or activates unintentionally.', 'A voice control that fires at random is annoying and can be unsafe, so background-noise samples are essential.', 'Smart speakers tune wake-word thresholds to balance missed commands against false activations.')
      ],
      technologies: [
        C('Teachable Machine Audio Project', 'A browser-based tool for training sound classifiers from short recorded samples.', 'It makes collecting samples, training and exporting a working audio model approachable without audio engineering.', 'Makers and educators use it for simple sound and voice prototypes.'),
        C('TensorFlow.js', 'A JavaScript library that runs trained models directly in the browser.', 'It lets your demo use the laptop microphone without sending audio to a server.', 'In-browser speech and gesture demos often run on TensorFlow.js for privacy and speed.')
      ],
      frameworks: ['Teachable Machine Audio', 'TensorFlow.js', 'Google Speech Commands dataset (optional background audio)'],
      tools: ['Teachable Machine', 'Laptop or phone microphone', 'Audacity for trimming or noise samples', 'Google Sheets for test log'],
      scope: {
        startingPoint: 'Four or five short command words and at least 20 recordings per word from two or more speakers, including the target background class.',
        boundary: 'One command classifier, one noise test and one browser demo. No wake-word always-listening mode, custom signal-processing pipeline or control of real locks or appliances.',
        completion: 'Unseen test recordings reach at least 85% overall accuracy, a noise test compares three conditions such as quiet, fan and music, and the report explains which command and condition caused the most failures.'
      },
      stack: {
        recommended: ['Teachable Machine Audio Project', 'TensorFlow.js export', 'Google Sites or GitHub Pages for the demo page'],
        alternatives: ['YAMNet transfer learning in Colab + Gradio', 'Speech Commands dataset with a small Keras model'],
        rationale: 'Teachable Machine handles microphone capture, spectrogram processing and browser export, keeping the project focused on data variety, testing and realistic expectations.'
      },
      prompt: {
        analogy: 'a puppy learning a few hand signals, but the signals are spoken words and the room is sometimes noisy',
        focus: 'Collect data from more than one voice and test under realistic noise. Keep the demo explicitly push-to-record, never always listening.',
        checks: ['Hold out recordings from the training set and confirm test speakers are not in the training data.', 'Measure accuracy separately in quiet, fan-noise and music conditions.', 'List every false trigger during a two-minute background-noise test while nobody is giving commands.'],
        safeguard: 'recording other people without consent, collecting always-on audio, or connecting commands to real locks, vehicles or appliances',
        firstQuestion: 'Which four or five commands should the recogniser know, and whose voices can you safely record?',
        next: ['Compare Teachable Machine with YAMNet embeddings on the same test set.', 'Explore Robotics & IoT to connect confirmed commands to a simulated device.']
      }
    },
    {
      id: 'ai-09',
      title: 'Semantic Notes Finder',
      category: 'Information Retrieval',
      difficulty: 'Intermediate',
      duration: '6–8 hrs',
      statement: 'Build a semantic search tool over your own course notes that finds relevant passages by meaning rather than exact keywords.',
      outcome: 'A working search app that returns ranked passages with similarity scores, evaluated on a set of queries with known answers.',
      goal: 'create a semantic search tool over real study notes and measure whether meaning-based retrieval beats simple keyword search',
      challenge: 'chunking notes sensibly and evaluating retrieval quality without confusing a convincing answer with a correct one',
      careers: ['Search engineer', 'Knowledge management analyst', 'AI application developer'],
      intro: {
        simple: 'You will split your notes into small passages, convert them into embeddings and build a search box that finds the passages most related to a question, even when the words differ.',
        problem: 'Keyword search fails when your notes use different wording from your question, so students waste time hunting through folders they created themselves.',
        beneficiaries: 'Students revising for exams, researchers with large reading collections and teams building internal knowledge tools.',
        create: 'A cleaned notes folder, a passage-chunking and embedding pipeline, a local vector index and a search interface showing ranked passages, sources and scores, plus a retrieval evaluation table.'
      },
      eli5: [
        'Imagine your notes are torn into small cards and each card is put into a library by what it means, not just by the words on it.',
        'When you ask a question, a helper turns your question into the same kind of meaning-list and finds the cards that are closest.',
        'Then it shows you the best three cards and where each one came from in your notebook.',
        'You test your helper with questions whose answers you already know, to see whether the right card appears near the top.'
      ],
      concepts: [
        C('Text embeddings', 'Dense numeric vectors representing the meaning of a passage.', 'They let a query match a passage that uses synonyms or different phrasing.', 'Semantic search, clustering and recommendation systems rely on embeddings.'),
        C('Chunking', 'Splitting long documents into passages of an appropriate size before embedding and retrieval.', 'Chunks that are too large dilute relevance; chunks that are too small lose context, so the split strategy shapes results.', 'RAG systems and enterprise search tools engineer chunking carefully for document collections.'),
        C('Retrieval evaluation', 'Measuring whether relevant passages appear in the top results for a set of test queries using metrics such as recall@3.', 'It turns search quality into something you can test and improve instead of judging by one lucky query.', 'Search teams use relevance judgments and ranking metrics to compare retrieval approaches.')
      ],
      technologies: [
        C('Sentence-Transformers', 'A library for embedding sentences and paragraphs with pre-trained semantic models.', 'It converts notes and queries into vectors using a free model that runs on a laptop or Colab.', 'Semantic search products and RAG pipelines use sentence-transformer models as their retrieval layer.'),
        C('ChromaDB', 'An open-source vector database for storing embeddings and querying nearest neighbours.', 'It persists your notes index and returns the top matching passages with metadata in a few lines.', 'AI applications use vector databases to give models access to private knowledge.'),
        C('Streamlit or Gradio', 'Interactive app frameworks for Python.', 'They provide the search box, result cards and score display without front-end work.', 'Internal knowledge tools and AI prototypes are commonly shared as Streamlit apps.')
      ],
      frameworks: ['Sentence-Transformers', 'ChromaDB', 'Streamlit', 'pandas'],
      tools: ['Google Colab or local Python', 'Your own course notes in Markdown, PDF or text format', 'Streamlit', 'Google Sheets for evaluation queries'],
      scope: {
        startingPoint: 'A personal notes collection of at least 20 pages or 8,000 words that you are allowed to use, plus 12 test questions with known source passages.',
        boundary: 'Embedding-based retrieval only, returning passages and sources. No generated answers, no external chat model and no private notes uploaded to public services.',
        completion: 'At least 60 passages are indexed with source metadata, all 12 test queries return results, recall@3 is calculated honestly and compared with a keyword baseline, and the app is usable by another student on your machine or private Space.'
      },
      stack: {
        recommended: ['sentence-transformers (MiniLM)', 'ChromaDB persistent client', 'Streamlit'],
        alternatives: ['FAISS for a lighter vector index', 'Hugging Face Transformers pipeline with a hosted Inference API'],
        rationale: 'The stack is free, runs locally for privacy and cleanly separates embedding, indexing and interface, making retrieval quality easy to diagnose.'
      },
      prompt: {
        analogy: 'a librarian who files your notes by what they mean and hands you the three most relevant cards when you ask a question',
        focus: 'This project is retrieval, not answer generation. Never invent answers; return real passages with sources and evaluate against a fixed query set.',
        checks: ['For every indexed passage, confirm its source file and chunk number can be traced back to the original note.', 'Ask the same question twice and confirm identical ranked passages and scores.', 'Compare semantic search against a keyword baseline on all 12 queries and record recall@3 for both.'],
        safeguard: 'uploading private notes, personal data or copyrighted textbooks to external services, or building a public index of material you do not own',
        firstQuestion: 'Which notes collection will we index, and what are three questions you have struggled to find answers to with keyword search?',
        next: ['Add a re-ranking step and measure whether recall@3 improves.', 'Explore Agentic AI to add a grounded question-answering layer with citations.']
      }
    },
    {
      id: 'ai-10',
      title: 'Vision Model Card & Bias Report',
      category: 'Responsible AI',
      difficulty: 'Intermediate',
      duration: '5–7 hrs',
      statement: 'Evaluate an existing image-classification model on a thoughtfully designed test set and publish a model card documenting its performance and failure modes.',
      outcome: 'A public model card, an evaluation notebook and a demo that shows predictions alongside the model’s intended and excluded uses.',
      goal: 'evaluate a pre-trained vision model rigorously and communicate its performance, limitations and risks in a model card anyone can understand',
      challenge: 'building a small but meaningful test set that reveals subgroup weaknesses instead of only confirming the model on easy examples',
      careers: ['Responsible AI reviewer', 'ML evaluation engineer', 'AI governance analyst'],
      intro: {
        simple: 'Instead of training a new model, you will examine one that already exists: test it on carefully chosen images, measure where it succeeds and fails, and write a clear public report called a model card.',
        problem: 'AI models are often shared with impressive headline accuracy but little information about who they fail for, what data they were trained on and when they should not be used.',
        beneficiaries: 'Developers deciding whether to reuse a model, affected communities, teachers and organisations that need transparent AI documentation.',
        create: 'An evaluation dataset of 60–100 images across chosen categories, an evaluation notebook with per-group metrics and a completed model card published online.'
      },
      eli5: [
        'Imagine a new student joins your class who is very good at recognising dogs in photos. Everyone says she is amazing.',
        'But you notice she is confused by small fluffy dogs and by dogs with dark fur. She only saw some kinds of dogs when she learned.',
        'You make a report card that says what she is good at, what she finds hard and when you should ask someone else.',
        'That is a model card: an honest report card for an AI model so people know when to trust it.'
      ],
      concepts: [
        C('Model cards', 'Short, structured documents describing a model’s purpose, training data, evaluation results, limitations and ethical considerations.', 'They give users the context needed to decide whether a model is appropriate for their situation.', 'Major AI labs and open-source model hubs publish model cards alongside released models.'),
        C('Disaggregated evaluation', 'Reporting performance separately for meaningful subgroups, such as image types, lighting conditions or object sizes.', 'A high overall score can mask poor performance on important subsets, especially underrepresented ones.', 'Fairness and safety reviews break down accuracy by demographic and environmental groups.'),
        C('Intended use and misuse', 'Explicitly stating what a model is designed for and which uses are out of scope.', 'It reduces harm when people reuse a model for decisions it was never evaluated for.', 'Regulators and procurement teams increasingly require intended-use statements before adopting AI systems.')
      ],
      technologies: [
        C('TensorFlow Hub or Hugging Face Models', 'Repositories of pre-trained image models that can be loaded with a few lines of code.', 'They provide a real, documented model to evaluate without spending time or compute on training.', 'Developers reuse pre-trained models for prototyping and production features.'),
        C('Google Colab', 'A reproducible notebook environment for running the evaluation and producing charts.', 'It keeps the test set, metrics and plots together so others can rerun the evaluation.', 'AI evaluation reports are frequently shared as notebooks for transparency.'),
        C('Gradio', 'A tool for creating an interactive demo of the evaluated model.', 'It lets reviewers upload an image and see predictions alongside a visible link to the model card.', 'Public model demonstrations on Spaces frequently use Gradio.')
      ],
      frameworks: ['TensorFlow Hub or Hugging Face Transformers', 'Model Cards for Model Reporting (Mitchell et al.)', 'Gradio'],
      tools: ['Google Colab', 'A pre-trained image classifier such as MobileNetV2', 'Unsplash or Wikimedia images with clear licences', 'Gradio', 'Google Docs or Markdown for the model card'],
      scope: {
        startingPoint: 'A chosen pre-trained image classifier with a known label set and a test set of 60–100 openly licensed images covering at least four intended classes and three subgroups.',
        boundary: 'Evaluation and documentation only: no model training, no deployment as a real decision system and no use of private or sensitive images. Three subgroup comparisons are enough.',
        completion: 'Every test image has source and subgroup metadata, per-class and per-subgroup metrics are reported with sample sizes, the demo displays predictions, and the published model card includes purpose, limitations, excluded uses and three concrete failure examples.'
      },
      stack: {
        recommended: ['Hugging Face image-classification pipeline', 'Google Colab', 'Gradio demo', 'Markdown model card on GitHub or Hugging Face'],
        alternatives: ['TensorFlow Hub MobileNet', 'Teachable Machine as a baseline for comparison'],
        rationale: 'Using an established pre-trained model keeps the project focused on evaluation rigour and communication, which are the skills a model card is meant to demonstrate.'
      },
      prompt: {
        analogy: 'writing an honest report card for a very clever student who is still confused by some kinds of dogs',
        focus: 'The deliverable is trustworthy documentation, not a high score. Choose subgroups before testing, report every result, and never use sensitive personal images.',
        checks: ['Verify each of the 60–100 images has a licence, a source link and a subgroup label.', 'Recompute overall accuracy from the prediction table and confirm it matches the notebook.', 'Ask someone outside the project to read only the model card and correctly state two things the model should not be used for.'],
        safeguard: 'scraping personal photos or faces, uploading sensitive images to a hosted demo, or describing the model as safe for high-stakes uses',
        firstQuestion: 'Which pre-trained image model will you evaluate, and which groups of images do you suspect it might handle unevenly?',
        next: ['Repeat the evaluation on a fine-tuned variant and compare model cards.', 'Explore Emerging Technologies to investigate synthetic-media detection and provenance.']
      }
    }
  ]);
})();
