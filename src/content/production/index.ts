import { chapterFiveLessons } from "./chapter-five";
import { chapterSixLessons } from "./chapter-six";
import { chapterOneLessons } from "./chapter-one";
import type { Lesson, Question, Topic } from "@/lib/content/schemas";
import { brainFactsTopics } from "./brain-facts-outline";

export { brainFactsOutlineSections, brainFactsSource } from "./brain-facts-outline";

// The owner-supplied book outline is safe to expose as curriculum structure.
// Approved interactive chapters retain their original runtime; the question bank remains separate.
export const productionTopics: Topic[] = brainFactsTopics;
const chapterTwoThree: Lesson[] = [
  {
    "slug": "senses-and-perception-module-1",
    "topicId": "senses-and-perception",
    "title": "Visual Transduction and the Retina",
    "summary": "From a stimulus to a neural signal; How the eye focuses light; The retinal layers and two directions of travel; Rods and cones; Why vision is sharpest at the center; Receptive fields and contrast; The blind spot.",
    "objectives": [
      "From a stimulus to a neural signal",
      "How the eye focuses light",
      "The retinal layers and two directions of travel",
      "Rods and cones",
      "Why vision is sharpest at the center",
      "Receptive fields and contrast",
      "The blind spot"
    ],
    "sections": [
      {
        "type": "paragraph",
        "text": "Explore the illustrated lesson and knowledge checks."
      }
    ],
    "keyTerms": [],
    "commonConfusions": [],
    "checkpointQuestionIds": [],
    "sourceReferences": [
      {
        "title": "NeuroScope Chapter 2 - Visual Transduction and the Retina",
        "publisher": "NeuroScope",
        "year": 2026,
        "note": "Final v1.0, RC4"
      }
    ],
    "order": 1,
    "status": "reviewed",
    "interactiveModule": "/content/chapter-2/index.html#m1"
  },
  {
    "slug": "senses-and-perception-module-2",
    "topicId": "senses-and-perception",
    "title": "From Retinal Signals to Visual Perception",
    "summary": "Visual fields and the optic chiasm; Relaying a visual map to the cortex; Combining simple features into complex representations; Recognizing objects and guiding actions; Two eyes, depth, and visual development; Restoring vision when sensory cells are lost.",
    "objectives": [
      "Visual fields and the optic chiasm",
      "Relaying a visual map to the cortex",
      "Combining simple features into complex representations",
      "Recognizing objects and guiding actions",
      "Two eyes, depth, and visual development",
      "Restoring vision when sensory cells are lost"
    ],
    "sections": [
      {
        "type": "paragraph",
        "text": "Explore the illustrated lesson and knowledge checks."
      }
    ],
    "keyTerms": [],
    "commonConfusions": [],
    "checkpointQuestionIds": [],
    "sourceReferences": [
      {
        "title": "NeuroScope Chapter 2 - From Retinal Signals to Visual Perception",
        "publisher": "NeuroScope",
        "year": 2026,
        "note": "Final v1.0, RC4"
      }
    ],
    "order": 2,
    "status": "reviewed",
    "interactiveModule": "/content/chapter-2/index.html#m2"
  },
  {
    "slug": "senses-and-perception-module-3",
    "topicId": "senses-and-perception",
    "title": "Hearing — Sound to Perception",
    "summary": "Sound as a physical stimulus; Carrying vibrations through the ear; The cochlea maps sound frequency; Turning movement into an electrical response; From the cochlea to the auditory cortex; Higher auditory processing and speech; Hearing loss and regenerative research.",
    "objectives": [
      "Sound as a physical stimulus",
      "Carrying vibrations through the ear",
      "The cochlea maps sound frequency",
      "Turning movement into an electrical response",
      "From the cochlea to the auditory cortex",
      "Higher auditory processing and speech",
      "Hearing loss and regenerative research"
    ],
    "sections": [
      {
        "type": "paragraph",
        "text": "Explore the illustrated lesson and knowledge checks."
      }
    ],
    "keyTerms": [],
    "commonConfusions": [],
    "checkpointQuestionIds": [],
    "sourceReferences": [
      {
        "title": "NeuroScope Chapter 2 - Hearing — Sound to Perception",
        "publisher": "NeuroScope",
        "year": 2026,
        "note": "Final v1.0, RC4"
      }
    ],
    "order": 3,
    "status": "reviewed",
    "interactiveModule": "/content/chapter-2/index.html#m3"
  },
  {
    "slug": "senses-and-perception-module-4",
    "topicId": "senses-and-perception",
    "title": "The Chemical Senses — Taste and Smell",
    "summary": "Detecting the chemical environment; Taste buds and the five basic tastes; Sending taste information to the brain; The olfactory receptor and its pathway; Combinations encode many odors; How taste and smell become flavor; Replacement of sensory cells and aging.",
    "objectives": [
      "Detecting the chemical environment",
      "Taste buds and the five basic tastes",
      "Sending taste information to the brain",
      "The olfactory receptor and its pathway",
      "Combinations encode many odors",
      "How taste and smell become flavor",
      "Replacement of sensory cells and aging"
    ],
    "sections": [
      {
        "type": "paragraph",
        "text": "Explore the illustrated lesson and knowledge checks."
      }
    ],
    "keyTerms": [],
    "commonConfusions": [],
    "checkpointQuestionIds": [],
    "sourceReferences": [
      {
        "title": "NeuroScope Chapter 2 - The Chemical Senses — Taste and Smell",
        "publisher": "NeuroScope",
        "year": 2026,
        "note": "Final v1.0, RC4"
      }
    ],
    "order": 4,
    "status": "reviewed",
    "interactiveModule": "/content/chapter-2/index.html#m4"
  },
  {
    "slug": "senses-and-perception-module-5",
    "topicId": "senses-and-perception",
    "title": "Touch and Spatial Sensation",
    "summary": "The skin as a sensory organ; Carrying touch signals to the brain; The brain's map of the body; Measuring tactile acuity.",
    "objectives": [
      "The skin as a sensory organ",
      "Carrying touch signals to the brain",
      "The brain's map of the body",
      "Measuring tactile acuity"
    ],
    "sections": [
      {
        "type": "paragraph",
        "text": "Explore the illustrated lesson and knowledge checks."
      }
    ],
    "keyTerms": [],
    "commonConfusions": [],
    "checkpointQuestionIds": [],
    "sourceReferences": [
      {
        "title": "NeuroScope Chapter 2 - Touch and Spatial Sensation",
        "publisher": "NeuroScope",
        "year": 2026,
        "note": "Final v1.0, RC4"
      }
    ],
    "order": 5,
    "status": "reviewed",
    "interactiveModule": "/content/chapter-2/index.html#m5"
  },
  {
    "slug": "senses-and-perception-module-6",
    "topicId": "senses-and-perception",
    "title": "Pain, Itch and Modulation",
    "summary": "Detecting harmful stimuli; Fast and slow pain signals; Why pain can persist or become more sensitive; How the brain regulates incoming pain signals; Approaches to pain relief.",
    "objectives": [
      "Detecting harmful stimuli",
      "Fast and slow pain signals",
      "Why pain can persist or become more sensitive",
      "How the brain regulates incoming pain signals",
      "Approaches to pain relief"
    ],
    "sections": [
      {
        "type": "paragraph",
        "text": "Explore the illustrated lesson and knowledge checks."
      }
    ],
    "keyTerms": [],
    "commonConfusions": [],
    "checkpointQuestionIds": [],
    "sourceReferences": [
      {
        "title": "NeuroScope Chapter 2 - Pain, Itch and Modulation",
        "publisher": "NeuroScope",
        "year": 2026,
        "note": "Final v1.0, RC4"
      }
    ],
    "order": 6,
    "status": "reviewed",
    "interactiveModule": "/content/chapter-2/index.html#m6"
  },
  {
    "slug": "movement-module-1",
    "topicId": "movement",
    "title": "Skeletal Muscles and Motor Units",
    "summary": "From the nervous system to muscles; Muscles that move and stabilize joints; Alpha motor neurons and motor units; What happens when motor neurons are lost?.",
    "objectives": [
      "From the nervous system to muscles",
      "Muscles that move and stabilize joints",
      "Alpha motor neurons and motor units",
      "What happens when motor neurons are lost?"
    ],
    "sections": [
      {
        "type": "paragraph",
        "text": "Explore the illustrated lesson and knowledge checks."
      }
    ],
    "keyTerms": [],
    "commonConfusions": [],
    "checkpointQuestionIds": [],
    "sourceReferences": [
      {
        "title": "NeuroScope Chapter 3 - Skeletal Muscles and Motor Units",
        "publisher": "NeuroScope",
        "year": 2026,
        "note": "Final v1.0, RC4"
      }
    ],
    "order": 1,
    "status": "reviewed",
    "interactiveModule": "/content/chapter-3/index.html#m1"
  },
  {
    "slug": "movement-module-2",
    "topicId": "movement",
    "title": "Sensory Feedback and Spinal Reflexes",
    "summary": "Sensing the moving body; Two kinds of muscle feedback; Automatic responses to stimuli; The stretch reflex and reciprocal inhibition; Withdrawal and support on the opposite side; Feedback during ordinary movement.",
    "objectives": [
      "Sensing the moving body",
      "Two kinds of muscle feedback",
      "Automatic responses to stimuli",
      "The stretch reflex and reciprocal inhibition",
      "Withdrawal and support on the opposite side",
      "Feedback during ordinary movement"
    ],
    "sections": [
      {
        "type": "paragraph",
        "text": "Explore the illustrated lesson and knowledge checks."
      }
    ],
    "keyTerms": [],
    "commonConfusions": [],
    "checkpointQuestionIds": [],
    "sourceReferences": [
      {
        "title": "NeuroScope Chapter 3 - Sensory Feedback and Spinal Reflexes",
        "publisher": "NeuroScope",
        "year": 2026,
        "note": "Final v1.0, RC4"
      }
    ],
    "order": 2,
    "status": "reviewed",
    "interactiveModule": "/content/chapter-3/index.html#m2"
  },
  {
    "slug": "movement-module-3",
    "topicId": "movement",
    "title": "Rhythmic and Voluntary Motor Control",
    "summary": "Circuits that produce rhythmic movements; Motor commands from the cerebral cortex; Higher regions work in parallel.",
    "objectives": [
      "Circuits that produce rhythmic movements",
      "Motor commands from the cerebral cortex",
      "Higher regions work in parallel"
    ],
    "sections": [
      {
        "type": "paragraph",
        "text": "Explore the illustrated lesson and knowledge checks."
      }
    ],
    "keyTerms": [],
    "commonConfusions": [],
    "checkpointQuestionIds": [],
    "sourceReferences": [
      {
        "title": "NeuroScope Chapter 3 - Rhythmic and Voluntary Motor Control",
        "publisher": "NeuroScope",
        "year": 2026,
        "note": "Final v1.0, RC4"
      }
    ],
    "order": 3,
    "status": "reviewed",
    "interactiveModule": "/content/chapter-3/index.html#m3"
  },
  {
    "slug": "movement-module-4",
    "topicId": "movement",
    "title": "Basal Ganglia and Selection of Movements",
    "summary": "Facilitating one action while suppressing another; Dopamine and Parkinson's disease; Huntington's disease and involuntary movement.",
    "objectives": [
      "Facilitating one action while suppressing another",
      "Dopamine and Parkinson's disease",
      "Huntington's disease and involuntary movement"
    ],
    "sections": [
      {
        "type": "paragraph",
        "text": "Explore the illustrated lesson and knowledge checks."
      }
    ],
    "keyTerms": [],
    "commonConfusions": [],
    "checkpointQuestionIds": [],
    "sourceReferences": [
      {
        "title": "NeuroScope Chapter 3 - Basal Ganglia and Selection of Movements",
        "publisher": "NeuroScope",
        "year": 2026,
        "note": "Final v1.0, RC4"
      }
    ],
    "order": 4,
    "status": "reviewed",
    "interactiveModule": "/content/chapter-3/index.html#m4"
  },
  {
    "slug": "movement-module-5",
    "topicId": "movement",
    "title": "Cerebellum, Adaptation and Motor Learning",
    "summary": "Coordinating the timing of muscle actions; Adjusting movements and learning skills; Cerebellar dysfunction.",
    "objectives": [
      "Coordinating the timing of muscle actions",
      "Adjusting movements and learning skills",
      "Cerebellar dysfunction"
    ],
    "sections": [
      {
        "type": "paragraph",
        "text": "Explore the illustrated lesson and knowledge checks."
      }
    ],
    "keyTerms": [],
    "commonConfusions": [],
    "checkpointQuestionIds": [],
    "sourceReferences": [
      {
        "title": "NeuroScope Chapter 3 - Cerebellum, Adaptation and Motor Learning",
        "publisher": "NeuroScope",
        "year": 2026,
        "note": "Final v1.0, RC4"
      }
    ],
    "order": 5,
    "status": "reviewed",
    "interactiveModule": "/content/chapter-3/index.html#m5"
  }
];

export const productionLessons: Lesson[] = [...chapterOneLessons, ...chapterTwoThree, ...chapterFiveLessons, ...chapterSixLessons];
export const productionQuestions: Question[] = [];
