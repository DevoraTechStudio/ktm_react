// import { SafeAreaView, StyleSheet, Text, View } from 'react-native'
// import React from 'react'
// import { Colors } from '../constant/colors'
// import Header from '../componets/header'

// const Message = () => {
//   return (
//     <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
//       <Header back title={'KTM Logistics Admin'} />
//       </SafeAreaView>
//   )
// }

// export default Message

// const styles = StyleSheet.create({})
import React, { useState, useCallback, useEffect } from 'react'
import { Bubble, GiftedChat, InputToolbar, Send, Time } from 'react-native-gifted-chat'
import { IMAGES } from '../constant/images'
import { Image, SafeAreaView, Text, TouchableOpacity, View } from 'react-native'
import Header from '../componets/header'
import { Regular } from '../constant/styles'
import { Colors } from '../constant/colors'

const Message=()=> {
  const [messages, setMessages] = useState([])

  useEffect(() => {
    setMessages([
      {
        _id: 1,
        text: 'Hello Driver',
        createdAt: new Date(),
        // user: {
        //   _id: 2,
        //   name: 'React Native',
        //   avatar: IMAGES.user1,
        // },
        user: {
          _id: 1,
          name: 'React Native',
          avatar: IMAGES.user1,
        },
      },
      {
        _id: 2,
        text: 'Hello developer',
        createdAt: new Date(),
        // user: {
        //   _id: 1,
        //   name: 'React Native',
        //   avatar: IMAGES.user1,
        // },
        user: {
          _id: 2,
          name: 'React Native',
          avatar: IMAGES.user1,
        },
      },
    ])
  }, [])

  const onSend = useCallback((messages = []) => {
    setMessages(previousMessages =>
      GiftedChat.append(previousMessages, messages),
    )
  }, [])
  const renderBubble = props => {
    return (
      <Bubble
        {...props}
        wrapperStyle={{
          right: {
            backgroundColor: 'transparent',
          },
        }}
        bottomContainerStyle={{
          right: {
            // backgroundColor:'pink',
            // color:'pink'
          },
        }}
        textStyle={{
          right: {
            color: 'white',
            backgroundColor: Colors.primary,
            justifyContent: 'center',
            paddingVertical: 15,
            paddingHorizontal: 20,
            borderRadius: 15,
            fontFamily: Regular
          },
          left: {
            color: Colors.black,
            backgroundColor: '#F0F4FF',
            justifyContent: 'center',
            paddingVertical: 15,
            paddingHorizontal: 20,
            fontFamily:Regular,
            borderRadius: 15,
          },
        }}
      />
    );
  };
  const renderSend = props => {
    return (
      <View style={{flexDirection: 'row'}}>
        <TouchableOpacity
          onPress={() => {
            // OpenGallary();
          }}
          style={{marginRight: -5, marginTop: 4}}>
          {/* <GalleryIcon /> */}
        </TouchableOpacity>

        <Send {...props}>
          <View style={{marginBottom: 15, marginRight: -10}}>
           
           <Image source={IMAGES.send} style={{height:30,width:30}}/>
          </View>
        </Send>
      </View>
    );
  };
  const renderTime = props => {
    //console.log(props);
    return (
      <Time
        {...props}
        timeTextStyle={{
          left: {
            color:  Colors.textGray,
            fontFamily: Regular,
            fontSize: 11,
          },
          right: {
            color:   Colors.textGray,
            fontFamily: Regular,
            fontSize: 11,
          },
        }}
      />
    );
  };
  const MessengerBarContainer = props => {
    return (
      <InputToolbar
        {...props}
        containerStyle={{
          backgroundColor: Colors.white,
          alignContent: 'center',
          justifyContent: 'center',
          borderWidth: 0,
          paddingTop: 6,
          marginHorizontal: 20,
          borderRadius: 10,
          borderTopColor: 'transparent',
        }}
      />
    );
  };
  return (
    <SafeAreaView style={{flex:1}}>
   <Header back title={'KTM Logistics Admin'} />
    <GiftedChat
      messages={messages}
      onSend={messages => onSend(messages)}
      user={{
        _id: 1,
      }}
      renderBubble={renderBubble}
      alwaysShowSend={true}
      renderSend={renderSend}
      renderInputToolbar={props => MessengerBarContainer(props)}
      scrollToBottom
      scrollToBottomStyle={{backgroundColor: Colors.litegray}}
      scrollToBottomComponent={() => {
        return (
          <View>
            <Text style={{color: Colors.secendory, fontSize: 24}}>▼</Text>
          </View>
        );
      }}
      renderAvatar={() => null}
      showAvatarForEveryMessage={true}
      // renderChatFooter={renderChatFooter}
      renderTime={renderTime}
      textInputStyle={{color: '#000'}}
      />
      </SafeAreaView>
  )
}
export default Message