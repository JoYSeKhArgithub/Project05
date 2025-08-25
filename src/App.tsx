import { JSX, memo, PropsWithChildren, useState } from 'react';
import { Image, ImageSourcePropType, Pressable, StyleSheet, Text, View } from 'react-native';
import ReactNativeHapticFeedback from "react-native-haptic-feedback"
import DiceOne from '../assets/One.png'
import DiceTwo from '../assets/Two.png'
import DiceThree from '../assets/Three.png'
import DiceFour from '../assets/Four.png'
import DiceFive from '../assets/Five.png'
import DiceSix from '../assets/Six.png'


type DiceProps = PropsWithChildren<{
  imageUrl: ImageSourcePropType
}>

const options = {
  enableVibrateFallback: true,
  ignoreAndroidSystemSettings: false,
};

const DiceComponent = ({ imageUrl }: DiceProps): JSX.Element => {
  return (
    <View>
      <Image
        style={styles.diceImage}
        source={imageUrl}
        resizeMode='contain'
        accessibilityLabel='Dice Face'
      />
    </View>
  )
}

const Dice = memo(DiceComponent)

function App(): JSX.Element {
  const [diceImage, setDiceImage] = useState<ImageSourcePropType>(DiceOne)
  const [diceImageOne, setDiceImageOne] = useState<ImageSourcePropType>(DiceOne)

  const rollDiceOnTap = () => {
    const getRandomDice = () => {
      const random = Math.floor(Math.random() * 6) + 1;
      switch (random) {
        case 1: return DiceOne;
        case 2: return DiceTwo;
        case 3: return DiceThree;
        case 4: return DiceFour;
        case 5: return DiceFive;
        case 6: return DiceSix;
        default: return DiceOne;
      }
    };

    setDiceImage(getRandomDice());
    setDiceImageOne(getRandomDice());

    ReactNativeHapticFeedback.trigger("impactLight", options);

  }


  return (
    <View style={styles.container}>

      <View style={styles.diceSection}>
        <Dice imageUrl={diceImage} />
        <Dice imageUrl={diceImageOne} />
      </View>
      <Pressable onPress={rollDiceOnTap}>
        <Text style={styles.rollDiceBtnText}>Roll The Dice</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  diceContainer: {
    width: 24,
    height: 12,
  },
  diceImage: {
    width: 200,
    height: 200
  },
  rollDiceBtnText: {
    paddingVertical: 10,
    paddingHorizontal: 40,
    borderWidth: 3,
    borderRadius: 8,
    backgroundColor: '#960b0bff',
    color: '#f9f3f3ff'
  },
  diceFirst: {
    flex: 1,
    flexDirection: 'column'
  },
  diceSection: {
    flexDirection: 'row'

  }
});

export default App;
