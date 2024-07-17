import React from 'react';
import { View, Text, FlatList, Image, TextInput, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
// import Header from '../components/header';
import { Colors } from '../constant/colors';
import { IMAGES } from '../constant/images';
import { Medium, Regular } from '../constant/styles';
// import Icon from 'react-native-vector-icons/FontAwesome';

const comments = [
  { id: '1', name: 'Mathilde Langevin', daysAgo: '4 days ago', text: "Look... I feel like I'm running out of ways to explain." },
  { id: '2', name: 'Valentina Giarre', daysAgo: '4 days ago', text: "Look... I feel like I'm running out of ways to explain." },
  { id: '3', name: 'Patrick Echers', daysAgo: '5 days ago', text: "Look... I feel like I'm running out of ways to explain this to you but once more, I shall try. This fly is a major problem for us. It will ruin our batch, and we need to destroy it and every trace of it, so we can cook." }
];

const CommentScreen = () => {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
      {/* <Header
        back
        title={"Comments"}
      /> */}
      <View style={styles.container}>
        <Text style={{ marginTop: 10, fontFamily: Medium, fontSize: 15, color: Colors.gray7 }}>125 Comments</Text>
        <FlatList
          showsVerticalScrollIndicator={false}
          data={comments}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ }}
          renderItem={({ item, index }) => (
            <>
              {index == 2 ?
                <View style={[styles.comment2, { marginLeft: 30, borderLeftWidth: 1, paddingLeft: 20,marginTop:20 ,borderLeftColor:Colors.border}]}>
                  <View style={{ flexDirection: 'row' }}>
                    <Image style={styles.avatar} source={IMAGES.user} />
                    <View style={styles.commentContent}>
                      <View style={styles.commentHeader}>
                        <Text style={styles.commentName}>Patrick Echers</Text>
                        <Text style={styles.commentDaysAgo}>5 days ago</Text>
                      </View>
                    </View>
                   
                  </View>
                  <Text style={styles.commentText}>Look... I feel like I'm running out of ways to explain this to you but once more, I shall try. This fly is a major problem for us. It will ruin our batch, and we need to destroy it and every trace of it, so we can cook.</Text>
                </View>
                :
                <>
                  <View>
                    <View style={styles.comment}>
                      <Image style={styles.avatar} source={IMAGES.user} />
                      <View style={styles.commentContent}>
                        <View style={styles.commentHeader}>
                          <View style={{flexDirection:'row',justifyContent:'space-between'}}>
                          <Text style={styles.commentName}>{item.name}</Text>
                          <Image style={{height:20,width:20,position:'absolute',position:'absolute' , left:230 , top:10}} source={IMAGES.leftarrow}/>
                          </View>
                          <Text style={styles.commentDaysAgo}>{item.daysAgo}</Text>
                          
                        </View>
                      </View>
                    </View>
                    <View style={[styles.commentView]}>
                      <Text style={styles.commentText}>{item.text}</Text>
                    </View>
                  </View>
                </>
              }
            </>
          )}
        />
        <View>


        </View>
        <View style={styles.inputContainer}>
          <TextInput style={styles.textInput} placeholder="Type message..." />
          {/* <TouchableOpacity style={styles.sendButton}> */}
          <Image source={IMAGES.send} style={{ height: 40, width: 40 }} />
          {/* </TouchableOpacity> */}
        </View>
      </View>
    </SafeAreaView>
  );
};

export default CommentScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
    marginHorizontal: 24
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  backButton: {
    marginRight: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  comment: {
    flexDirection: 'row',
    marginBottom: 16,
    marginTop: 15
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 16,
  },
  commentContent: {
    // flex: 1,
  },
  commentHeader: {
    marginBottom: 4,

  },
  commentName: {
    fontFamily: Medium,
    fontSize: 14,
    color: Colors.black
  },
  commentDaysAgo: {
    fontFamily: Regular,
    fontSize: 14,
    color: Colors.gray7
  },
  commentText: {
    fontFamily: Regular,
    fontSize: 13,
    color: Colors.gray7,
    // width: 300
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
  },
  textInput: {
    flex: 1,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#ddd',
    marginRight: 8,
    height: 40,
    paddingHorizontal: 20,
    fontFamily: Regular,
    color: Colors.black
  },
  sendButton: {
    backgroundColor: '#007bff',
    padding: 10,
    borderRadius: 50,
  },
  commentView: { borderBottomWidth: 1, paddingBottom: 15, borderBottomColor: Colors.border },
  comment2: {

    marginBottom: 16,
    // marginTop: 15
  },
});
