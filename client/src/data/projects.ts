export const EMAIL = 'mhatreshreya111@gmail.com'

export type Link = { label: string; href: string; kind: 'video' | 'repo' | 'live' }
export type Project = {
  img: string
  bg: string
  title: string
  key: string
  rows: [string, string, string]
  short: string     // one line shown on the laptop page
  long: string      // longer text for the "discuss a project" slideshow
  stack: string[]
  facts: string[]
  links: Link[]
}

export const PROJECTS: Project[] = [
  {
    img: '/projects/studygenie-full.webp',
    bg: 'linear-gradient(#f8f9fc 50%,#f8f9fc 50%)',
    title: 'STUDY GENIE',
    key: '// study genie',
    rows: ['FULL STACK', 'AI STUDY APP', 'REACT · NODE · MONGO'],
    short: '— turns Google Classroom notes into exam-first notes, quizzes, flashcards and revision sheets.',
    long: 'An AI study app for exam season. It reads the material teachers post in Google Classroom, from text PDFs and scans to photos, PPTX and DOCX, and turns it into exam-first notes with critical-yield tags, quizzes, flashcards and a one-click Exam Cram sheet.',
    stack: ['React', 'Vite', 'Tailwind', 'Zustand', 'Node.js', 'Express', 'MongoDB', 'Gemini + Groq fallback', 'Google Classroom & Drive APIs', 'Razorpay'],
    facts: ['Past Paper Analyzer ranks likely questions by marks', 'Backup AI model takes over automatically', 'Big files are chunked and ranked by topic'],
    links: [
      { label: 'Video', href: 'https://lnkd.in/p/dKKamrRB', kind: 'video' },
      { label: 'Frontend', href: 'https://github.com/shreya09032006/AI-exam-notes-frontend1', kind: 'repo' },
      { label: 'Backend', href: 'https://github.com/shreya09032006/AI-exam-notes-backend', kind: 'repo' },
    ],
  },
  {
    img: '/projects/curasense-full.webp',
    bg: 'linear-gradient(#240b18 50%,#300c1a 50%)',
    title: 'CURASENSE AI',
    key: '// curasense ai',
    rows: ['MACHINE LEARNING', 'HEALTH PREDICTION', 'REACT · FASTAPI'],
    short: '— predicts heart disease, diabetes and breast cancer risk, and reads lab reports and ECGs.',
    long: 'A health-education app built during my CodeAlpha ML internship. It predicts risk for heart disease, diabetes and breast cancer, fills the form from your voice, explains lab reports in plain language, and adds an ECG reader, a diet and exercise assistant and a nearby-doctors map.',
    stack: ['Python', 'FastAPI', 'React + TypeScript', 'Logistic Regression', 'SVM', 'Random Forest', 'XGBoost', 'Supabase PostgreSQL', 'Render', 'Vercel'],
    facts: ['Four algorithms tuned with grid search and cross-validation per disease', 'Voice or text form filling', 'Educational use only, not medical advice'],
    links: [
      { label: 'Video', href: 'https://lnkd.in/p/d-cyCzYN', kind: 'video' },
      { label: 'Live site', href: 'https://code-alpha-disease-prediction-sigma.vercel.app', kind: 'live' },
      { label: 'Code', href: 'https://github.com/shreya09032006/CodeAlpha_DiseasePrediction', kind: 'repo' },
    ],
  },
  {
    img: '/projects/inklens-full.webp',
    bg: 'linear-gradient(#a4a1c1 50%,#d1d2f6 50%)',
    title: 'INKLENS',
    key: '// inklens',
    rows: ['MACHINE LEARNING', 'HANDWRITING OCR', 'CNN · TROCR'],
    short: '— reads handwritten letters, words and whole essays from a photo with a CNN and TrOCR.',
    long: 'InkLens reads handwriting from a photo: single letters and digits with a CNN trained on EMNIST, words and notes with a TrOCR transformer, and full essays with an AI editor that fixes grammar, gives feedback and scores, and exports a PDF report.',
    stack: ['Python', 'TensorFlow / Keras', 'PyTorch', 'Hugging Face TrOCR', 'Flask', 'OpenCV', 'React', 'Tailwind CSS'],
    facts: ['62-class EMNIST model says “case unclear” instead of guessing', 'History and insights dashboard for every scan', 'Predictions averaged over image variants for reliability'],
    links: [
      { label: 'Video', href: 'https://lnkd.in/p/dpEjrcjy', kind: 'video' },
      { label: 'Code', href: 'https://github.com/shreya09032006/CodeAlpha_HandwrittenCharacterRecognition', kind: 'repo' },
    ],
  },
  {
    img: '/projects/moodbee-full.webp',
    bg: 'linear-gradient(#e3ddf9 50%,#6b5b7f 50%)',
    title: 'MOODBEE',
    key: '// moodbee',
    rows: ['MACHINE LEARNING', 'MOOD DETECTION', 'WAV2VEC2 · RESNET18'],
    short: '— finds your mood from your voice and your face, behind a 3D honeybee landing page.',
    long: 'Moodbee finds your mood from a few seconds of speech and from a live webcam feed. Voice emotion comes with a confidence score for every class, and the face detector draws a box with a smoothed prediction. The landing page is a 3D honeybee that follows your scroll.',
    stack: ['Python', 'PyTorch', 'wav2vec2', 'ResNet18', 'scikit-learn', 'Flask', 'React', 'Tailwind CSS', 'three.js'],
    facts: ['Voice model went from 51% to 78% on unseen speakers', 'Data split by speaker so the score reflects real use', 'Trained on RAVDESS, TESS and FER2013'],
    links: [
      { label: 'Video', href: 'https://lnkd.in/p/d-YxCrKn', kind: 'video' },
      { label: 'Code', href: 'https://github.com/shreya09032006/CodeAlpha_EmotionRecognition', kind: 'repo' },
    ],
  },
]
