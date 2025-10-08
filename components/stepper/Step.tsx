import React from 'react'
import { StyleSheet, View } from 'react-native'
import { Text, useTheme } from 'react-native-paper'
import ButtonComponent from '../Button/ButtonComponent'

type TStep = {
  activeStep: number
  children: React.ReactNode
  stepCount: number
  label: string
  onNext?: () => void
  onPrev?: () => void
  onSubmit?: () => void
  setActiveStep: (param: number) => void
}

export default function Step({
  activeStep = 0,
  stepCount,
  label,
  onNext,
  onPrev,
  onSubmit,
  children,
  ...props
}: TStep) {
  const theme = useTheme()
  const onNextStep = () => {
    onNext?.()
    props.setActiveStep(activeStep + 1)
  }

  const onPrevStep = () => {
    onPrev?.()
    props.setActiveStep(activeStep - 1)
  }

  const onSubmitStep = () => {
    onSubmit?.()
  }

  const firstStep = activeStep === 0
  const prevButton = (): React.ReactElement => {
    return (
      <ButtonComponent
        mode="contained"
        disabled={firstStep}
        onPress={onPrevStep}
      >
        Previous
      </ButtonComponent>
    )
  }
  const nextButton = (): React.ReactElement => {
    return (
      <ButtonComponent
        mode="contained"
        style={{ backgroundColor: theme.colors.blueBtn }}
        onPress={onNextStep}
      >
        Next
      </ButtonComponent>
    )
  }

  const submitButton = (): React.ReactElement => {
    return (
      <ButtonComponent
        mode="contained"
        onPress={onSubmitStep}
        style={{ backgroundColor: theme.colors.submit, paddingHorizontal: 10 }}
      >
        <Text style={{ color: '#ffffff' }}>Submit</Text>
      </ButtonComponent>
    )
  }
  return (
    <View>
      <View style={styles.stepLabel}>
        <View
          style={[styles.stepCircle, { backgroundColor: theme.colors.blueBtn }]}
        >
          <Text style={styles.stepText}>{activeStep + 1}</Text>
        </View>
        <Text style={[styles.labelText, { color: theme.colors.darkText }]}>
          {label}
        </Text>
      </View>
      <View style={styles.content}>{children}</View>
      <View style={styles.btnContainer}>
        {prevButton()}
        {stepCount - 1 === activeStep ? submitButton() : nextButton()}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  stepLabel: {
    height: 70,
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#D5DAF9',
    padding: 10,
  },
  content: {
    padding: 20,
    paddingVertical: 10,
  },
  stepCircle: {
    height: 40,
    width: 40,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 100,
  },
  stepText: {
    fontSize: 18,
    color: '#ffffff',
  },
  labelText: {
    fontWeight: 'bold',
    fontSize: 18,
  },
  btnContainer: {
    paddingTop: 10,
    paddingHorizontal: 20,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
})
