// components/CommentsModal.js
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  FlatList,
  Image,
  Modal,
  Dimensions,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

const { width, height } = Dimensions.get('window');

const COMMENTS_DATA = [
  {
    id: '1',
    user: 'martini_rond',
    comment: 'How neatly I write the date in my book',
    time: '22h',
    likes: '4',
    avatar: require('../assets/avatar.png'),
  },
  {
    id: '2',
    user: 'maxjacobson',
    comment: "Now that's a skill very talented",
    time: '22h',
    likes: '1',
    avatar: require('../assets/avatar.png'),
  },
  {
    id: '3',
    user: 'zackjohn',
    comment: 'Doing this would make me so anxious',
    time: '22h',
    likes: '9',
    avatar: require('../assets/avatar.png'),
  },
  {
    id: '4',
    user: 'kiero_d',
    comment: 'Use that on r air forces to whiten them',
    time: '21h',
    likes: '9',
    avatar: require('../assets/avatar.png'),
  },
  {
    id: '5',
    user: 'mis_potter',
    comment: "Sipuld've used that on his forces 😂😂",
    time: '13h',
    likes: '4',
    avatar: require('../assets/avatar.png'),
  },
  {
    id: '6',
    user: 'karennne',
    comment: 'No pressure',
    time: '22h',
    likes: '2',
    avatar: require('../assets/avatar.png'),
  },
  {
    id: '7',
    user: 'joshua_l',
    comment: 'My OCD couldn\'t do it',
    time: '15h',
    likes: '2',
    avatar: require('../assets/avatar.png'),
  },
];

export default function CommentsModal({ visible, onClose, postData }) {
  const [comment, setComment] = useState('');
  const [comments, setComments] = useState(COMMENTS_DATA);

  const sendComment = () => {
    if (comment.trim()) {
      const newComment = {
        id: Date.now().toString(),
        user: 'current_user',
        comment: comment.trim(),
        time: 'now',
        likes: '0',
        avatar: require('../assets/avatar.png'),
      };
      setComments([newComment, ...comments]);
      setComment('');
    }
  };

  const renderComment = ({ item }) => (
    <View style={styles.commentItem}>
      <Image source={item.avatar} style={styles.commentAvatar} />
      <View style={styles.commentContent}>
        <View style={styles.commentHeader}>
          <Text style={styles.commentUser}>@{item.user}</Text>
          <Text style={styles.commentTime}>{item.time}</Text>
        </View>
        <Text style={styles.commentText}>{item.comment}</Text>
        <View style={styles.commentActions}>
          <TouchableOpacity>
            <Text style={styles.commentReply}>Reply</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.commentLikeBtn}>
            <Icon name="heart-outline" size={14} color="#888" />
            <Text style={styles.commentLikeCount}>{item.likes}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.modalContainer}
      >
        <TouchableOpacity style={styles.overlay} onPress={onClose} />
        
        <View style={styles.modalContent}>
          {/* Header */}
          <View style={styles.modalHeader}>
            <View style={styles.dragIndicator} />
            <View style={styles.headerTop}>
              <Text style={styles.headerTitle}>
                Comments ({comments.length})
              </Text>
              <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
                <Icon name="close" size={24} color="#fff" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Post Info */}
          <View style={styles.postInfo}>
            <Image source={postData?.avatar || require('../assets/avatar.png')} style={styles.postAvatar} />
            <View style={styles.postContent}>
              <Text style={styles.postUser}>@{postData?.user || 'user'}</Text>
              <Text style={styles.postDesc}>{postData?.description || ''}</Text>
            </View>
          </View>

          {/* Comments List */}
          <FlatList
            data={comments}
            renderItem={renderComment}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.commentsList}
          />

          {/* Input Bar */}
          <View style={styles.inputContainer}>
            <Image source={require('../assets/avatar.png')} style={styles.inputAvatar} />
            <View style={styles.inputWrapper}>
              <TextInput
                style={styles.input}
                placeholder="Add comment..."
                placeholderTextColor="#888"
                value={comment}
                onChangeText={setComment}
                multiline
              />
              <TouchableOpacity 
                onPress={sendComment}
                style={[styles.sendBtn, !comment.trim() && styles.sendBtnDisabled]}
                disabled={!comment.trim()}
              >
                <Icon name="send" size={20} color={comment.trim() ? '#25F4EE' : '#555'} />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContent: {
    backgroundColor: '#000',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: height * 0.85,
    minHeight: height * 0.5,
  },
  modalHeader: {
    paddingTop: 10,
    paddingBottom: 15,
    borderBottomWidth: 0.5,
    borderBottomColor: '#222',
  },
  dragIndicator: {
    width: 40,
    height: 4,
    backgroundColor: '#555',
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 15,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  closeBtn: {
    padding: 5,
  },
  postInfo: {
    flexDirection: 'row',
    padding: 15,
    borderBottomWidth: 0.5,
    borderBottomColor: '#222',
  },
  postAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  postContent: {
    flex: 1,
  },
  postUser: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
    marginBottom: 4,
  },
  postDesc: {
    color: '#aaa',
    fontSize: 13,
  },
  commentsList: {
    paddingHorizontal: 15,
    paddingBottom: 10,
  },
  commentItem: {
    flexDirection: 'row',
    marginTop: 15,
  },
  commentAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: 12,
  },
  commentContent: {
    flex: 1,
  },
  commentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  commentUser: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 13,
    marginRight: 10,
  },
  commentTime: {
    color: '#888',
    fontSize: 11,
  },
  commentText: {
    color: '#ddd',
    fontSize: 13,
    marginBottom: 6,
  },
  commentActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  commentReply: {
    color: '#888',
    fontSize: 12,
    marginRight: 15,
  },
  commentLikeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  commentLikeCount: {
    color: '#888',
    fontSize: 12,
    marginLeft: 4,
  },
  inputContainer: {
    flexDirection: 'row',
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderTopWidth: 0.5,
    borderTopColor: '#222',
    backgroundColor: '#000',
  },
  inputAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: 10,
  },
  inputWrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
    borderRadius: 25,
    paddingHorizontal: 15,
    paddingVertical: 5,
  },
  input: {
    flex: 1,
    color: '#fff',
    fontSize: 14,
    paddingVertical: 8,
    maxHeight: 80,
  },
  sendBtn: {
    padding: 5,
    marginLeft: 5,
  },
  sendBtnDisabled: {
    opacity: 0.5,
  },
});