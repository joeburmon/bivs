import React, { useEffect, useState } from 'react'
import { View } from 'react-native'

type StepProps = {
  children: React.ReactNode
  activeStep: number
}

export default function Steps({
  children,
  activeStep: initialActiveStep = 0,
}: StepProps) {
  const [activeStep, setActiveStep] = useState(0)
  const [stepCount, setStepCount] = useState(0)

  useEffect(() => {
    setStepCount(React.Children.count(children))
  }, [children])

  useEffect(() => {
    setActiveStep(initialActiveStep)
  }, [initialActiveStep])

  const handleSetActiveStep = (step: number) => {
    setActiveStep(step)
  }

  return (
    <View>
      {React.cloneElement(children[activeStep], {
        setActiveStep: handleSetActiveStep,
        activeStep,
        stepCount,
      })}
    </View>
  )
}
