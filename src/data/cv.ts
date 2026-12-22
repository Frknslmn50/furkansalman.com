// CV content shown on the homepage, kept as plain data so the page only
// decides how it looks. Source of facts: public/furkan-salman-cv.pdf.
// Public site: no confidential employer data and no private contact details.

export const CV_PDF = '/furkan-salman-cv.pdf';

export const contact = {
	email: 'furkan.salman@uzh.ch',
	linkedin: 'https://www.linkedin.com/in/furkan-salman-b80b981b3',
	github: 'https://github.com/Frknslmn50',
};

export const location = 'Zurich, Switzerland';

export const headline =
	'Data scientist · Machine learning and NLP · MSc student in AI at the University of Zurich';

export const intro = [
	"I build machine learning and language model systems. For two years I was a data scientist in corporate banking at DenizBank in Istanbul. There I built a language model pipeline that categorised money transfers in production without labelled training data, and models that helped sales teams decide which customers to approach. Now I'm doing an MSc in Informatics, majoring in AI, at the University of Zurich.",
];

export const lookingFor =
	"I'm looking for a working student position or internship in data and AI in Switzerland, available from March 2027. I bring two years of experience building machine learning systems in banking.";

interface Entry {
	period: string;
	title: string;
	place: string;
	note?: string;
	points: string[];
	// Technologies named in the CV for this role. Shown as small tags.
	tags?: string[];
}

export const experience: Entry[] = [
	{
		period: '09/2024 – 08/2026',
		title: 'Data Scientist, Corporate Banking Analytics',
		place: 'DenizBank, Istanbul',
		points: [
			'Proposed and built a language model pipeline that categorised money transfers in production without labelled training data. Its output was the basis for customer segmentation and campaigns.',
			'Reviewed misclassified transactions regularly and used the findings to improve the prompt, the preprocessing and a parallel rule-based process.',
			'Deployed XGBoost and CatBoost models that helped sales teams decide which customers to approach for credit cards, card insurance and agricultural loans.',
			'Built automated profitability reporting for corporate customers and did feasibility analyses for the branch network.',
			"Initiated and built a CI/CD pipeline for models, moved the team's models onto it and trained colleagues.",
		],
		tags: ['LLMs', 'XGBoost', 'CatBoost', 'CI/CD'],
	},
	{
		period: '01/2024 – 06/2024',
		title: 'Data Science Intern',
		place: 'Eczacıbaşı Bilişim, Istanbul',
		points: [
			'Fine-tuned BERT and RoBERTa to classify Turkish IT service desk tickets into 172 categories. The system is in use, and the work led to an IEEE paper.',
			'Built sales forecasting models with XGBoost, CatBoost and LightGBM.',
		],
		tags: ['BERT', 'RoBERTa', 'PyTorch', 'Hugging Face', 'XGBoost', 'CatBoost', 'LightGBM'],
	},
	{
		period: '08/2023 – 09/2023',
		title: 'Data Science Intern',
		place: 'Havelsan, Istanbul',
		note: '6 weeks',
		points: [
			'Built models for anomaly detection and equipment fault classification on multi-sensor time-series data.',
		],
	},
];

export const education: Entry[] = [
	{
		period: '09/2026 – 2028 (expected)',
		title: 'MSc Informatics, Major in AI, Minor in Data Science',
		place: 'University of Zurich',
		points: [
			"Master's project from spring 2027: “Who Stands Where?”, on how large language models represent speakers' political views.",
			'Coursework: Advanced Topics in AI, Machine Translation, Foundations of Data Science, Network Science.',
		],
	},
	{
		period: '09/2026 – present',
		title: 'Special Student',
		place: 'ETH Zurich',
		points: ['Introduction to Neuroinformatics.'],
	},
	{
		period: '2020 – 2024',
		title: 'BSc Computer Engineering',
		place: 'Yıldız Technical University, Istanbul',
		points: [
			'GPA 3.70 / 4.00, high honour; 3rd-highest GPA in a cohort of more than 100 students.',
			'Thesis: Natural Language Inference on Clinical Trial Reports.',
		],
	},
	{
		period: '02/2023 – 06/2023',
		title: 'Erasmus Exchange Semester',
		place: 'Warsaw University of Technology, Poland',
		points: [],
	},
];

export const publication = {
	year: '2024',
	authors: 'E. Paket, G. Şenerkek, F. B. Akyol, F. Salman',
	title: 'IT Service Desk Ticket Classification via Large Language Models',
	venue: 'UBMK 2024, IEEE, pp. 135–140',
	url: 'https://doi.org/10.1109/UBMK63289.2024.10773473',
	summary:
		'Compared Titan, Llama and Mistral with BERT on 172 classes, fine-tuned and zero-shot; the fine-tuned, task-specific models performed best.',
};

export const skills: { group: string; items: string }[] = [
	{
		group: 'Generative AI',
		items:
			'RAG (hybrid retrieval), LLM agents and routing, guardrails, prompting, local LLM inference (llama.cpp), MCP',
	},
	{
		group: 'NLP and ML',
		items:
			'transformer fine-tuning (BERT, RoBERTa), Hugging Face, PyTorch, embeddings, spaCy, SPARQL, scikit-learn, XGBoost, CatBoost',
	},
	{ group: 'Engineering', items: 'Python, SQL, Git, pytest, CI/CD, Docker, Kubernetes, Linux' },
	{
		group: 'Cloud and MLOps',
		items: 'MLflow, Red Hat OpenShift, Amazon Bedrock, PySpark (basic)',
	},
	{ group: 'Domain', items: 'corporate banking, payments, card products, customer segmentation' },
	{
		group: 'Languages',
		items: 'Turkish (native) · English (C1, IELTS 8.0) · German (basic, learning)',
	},
];
