'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'

const questions = [
  'How would you rate your energy level?',
  'Have you noticed a decrease in libido?',
  'Have you noticed reduced strength or physical endurance?',
  'Have you experienced low mood, irritability or difficulty concentrating?',
  'Do you regularly experience poor or disrupted sleep?',
  'Have laboratory tests ever shown low testosterone?'
]

const choices = ['No / normal', 'Mild', 'Moderate', 'Significant']

export function TestosteroneQuestionnaire() {
  const [answers, setAnswers] = useState<Record<number, string>>({})
  const resultDialog = useRef<HTMLDialogElement>(null)
  const isComplete = questions.every((_, index) => Boolean(answers[index]))
  const assessmentScore = Object.values(answers).reduce(
    (total, answer) => total + Math.max(choices.indexOf(answer), 0),
    0
  )
  const shouldBookAssessment = assessmentScore >= 6

  return (
    <section className="bg-[#EAF7F6] px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mt-5 font-serif text-4xl leading-tight sm:text-5xl">Testosterone assessment questionnaire</h2>
          <p className="mt-5 text-lg leading-8 text-[#333333]/68">Answer all six questions to see a result on this page. Your answers stay on this page. <Link href="/privacy" className="text-teal-text underline underline-offset-4">Privacy information</Link></p>
        </div>

        <div className="mt-12 overflow-hidden rounded-3xl border border-[#2AA7A1]/15 bg-white shadow-[0_24px_70px_rgba(42,167,161,0.12)]">
          <div className="space-y-5 p-6 sm:p-10">
            {questions.map((question, questionIndex) => (
              <fieldset className="rounded-2xl border border-[#333333]/10 bg-[#F4F6F7] p-5 sm:p-6" key={question}>
                <legend className="px-2 text-lg font-medium leading-7"><span className="mr-2 text-teal-text">{questionIndex + 1}.</span>{question}</legend>
                <div className="mt-4 grid gap-2 sm:grid-cols-4">
                  {choices.map((choice) => (
                    <label className={`cursor-pointer rounded-xl border px-4 py-3 text-center text-sm transition has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink ${answers[questionIndex] === choice ? 'border-[#2AA7A1] bg-[#BFEAE7] text-[#333333]' : 'border-[#333333]/10 bg-white hover:border-[#2AA7A1]/50'}`} key={choice}>
                      <input
                        className="sr-only"
                        type="radio"
                        name={`question-${questionIndex + 1}`}
                        value={choice}
                        checked={answers[questionIndex] === choice}
                        onChange={() => setAnswers((current) => ({ ...current, [questionIndex]: choice }))}
                      />
                      {choice}
                    </label>
                  ))}
                </div>
              </fieldset>
            ))}
          </div>

          <dialog ref={resultDialog} className={`m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-xl rounded-3xl p-7 text-ink shadow-2xl backdrop:bg-ink/70 sm:p-10 ${shouldBookAssessment ? 'bg-[#BFEAE7]' : 'bg-white'}`} aria-labelledby="screening-result-title">
            <button type="button" onClick={() => resultDialog.current?.close()} className="absolute right-5 top-5 flex size-11 items-center justify-center rounded-full bg-white/75 text-xl text-[#333333] transition hover:bg-white" aria-label="Close result">&times;</button>
            <p className="pr-12 text-xs font-medium text-[#247F7A]">Screening complete</p>
            <h3 id="screening-result-title" className="mt-4 pr-8 font-serif text-4xl leading-tight text-[#333333]">
              {shouldBookAssessment ? 'Your answers suggest booking an assessment.' : 'Consider speaking with a provider.'}
            </h3>
            <p className="mt-5 leading-7 text-[#333333]/70">
              {shouldBookAssessment
                ? 'Several of your responses indicate symptoms worth discussing with a qualified provider. We strongly encourage you to book an appointment to review your history and determine whether laboratory testing or treatment may be appropriate.'
                : 'This screening does not show a strong symptom pattern, but it cannot rule out a medical concern. Book an appointment if symptoms persist, change, or affect your well-being.'}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/locations#choose-clinic" onClick={() => resultDialog.current?.close()} className="inline-flex justify-center rounded-full bg-[#333333] px-7 py-4 text-sm font-medium text-white no-underline transition hover:bg-[#2AA7A1] hover:text-ink-dark">
                Choose a clinic
              </Link>
              <button type="button" onClick={() => resultDialog.current?.close()} className="rounded-full border border-[#333333]/20 px-7 py-4 text-sm font-medium text-[#333333] transition hover:border-[#2AA7A1] hover:text-[#247F7A]">Review answers</button>
            </div>
          </dialog>

          <div className="bg-[#333333] p-6 text-white sm:flex sm:items-center sm:justify-between sm:gap-8 sm:p-10">
            <div>
              <p className="text-sm text-white/65">{Object.keys(answers).length} of {questions.length} questions answered</p>
              <p className="mt-2 max-w-xl text-xs leading-5 text-white/75">This screening does not diagnose low testosterone or guarantee treatment. A qualified provider must review your history and appropriate laboratory testing.</p>
            </div>
            <button type="button" onClick={() => resultDialog.current?.showModal()} disabled={!isComplete} className="mt-6 w-full shrink-0 rounded-full bg-[#BFEAE7] px-8 py-4 text-sm font-medium text-[#333333] transition hover:bg-white disabled:cursor-not-allowed disabled:bg-white/15 disabled:text-white/40 sm:mt-0 sm:w-auto">See result</button>
          </div>
        </div>
      </div>
    </section>
  )
}
