<template>
    <div>
        <h2 class="page-title">📝 Vocabulary Test</h2>
        <div v-if="loading">Loading vocabulary word...</div>
        
        <div v-else-if="!currentWord" class="test-container">
            <p>Database is empty or connection failed. Please add new words!</p>
            <button class="custom-button success-button" @click="fetchWord">Try Again</button>
        </div>
        
        <div v-else class="test-container">
            <p class="word-term">{{ currentWord.Term }}</p>
            <p class="instruction">Provide the Meaning AND the Part of Speech:</p>
            
            <form @submit.prevent="checkAnswer">
                <div class="input-group">
                    <label for="answer-meaning">Meaning:</label>
                    <input type="text" id="answer-meaning" v-model="userAnswer.meaning" :disabled="isAnswered" placeholder="Enter meaning..." required>
                </div>
                
                <div class="input-group">
                    <label for="answer-pos">Part of Speech:</label>
                    <input type="text" id="answer-pos" v-model="userAnswer.pos" :disabled="isAnswered" placeholder="Enter Part of Speech..." required>
                </div>
                
                <button type="submit" :disabled="isAnswered" class="custom-button submit-button full-width">Check Answers</button>
                <button type="button" v-if="isAnswered" class="custom-button next-button full-width" @click="nextWord">Next Word</button>
            </form>

            <div v-if="isAnswered" :class="['result-box', isCorrect ? 'correct' : 'incorrect']">
                <p><strong>Result:</strong> {{ resultMessage }}</p>
                <p v-if="!meaningCorrect">Correct Meaning: <strong>{{ currentWord.Meaning }}</strong></p>
                <p v-if="!posCorrect">Correct Part of Speech: <strong>{{ currentWord.PartOfSpeech }}</strong></p>
            </div>
        </div>
    </div>
</template>

<script>
import axios from 'axios';

export default {
    name: 'VocabularyTestPage',
    data() {
        return {
            loading: false,
            currentWord: null,
            userAnswer: { meaning: '', pos: '' },
            isAnswered: false,
            isCorrect: false,
            meaningCorrect: false,
            posCorrect: false,
            resultMessage: ''
        };
    },
    created() {
        this.fetchWord();
    },
    methods: {
        async fetchWord() {
            this.loading = true;
            this.isAnswered = false;
            this.userAnswer = { meaning: '', pos: '' };
            this.currentWord = null;

            try {
                // THAY ĐỔI QUAN TRỌNG: Gọi API lấy TẤT CẢ từ vựng (API này chắc chắn chạy)
                const response = await axios.get('http://localhost:4000/words/');
                const allWords = response.data;

                if (allWords && allWords.length > 0) {
                    // LOGIC RANDOM TẠI FRONTEND
                    const randomIndex = Math.floor(Math.random() * allWords.length);
                    this.currentWord = allWords[randomIndex];
                } else {
                    this.currentWord = null;
                }
            } catch (error) {
                console.error("Error loading vocabulary:", error);
                this.currentWord = null;
            } finally {
                this.loading = false;
            }
        },
        checkAnswer() {
            const correctMeaning = this.currentWord.Meaning ? this.currentWord.Meaning.trim().toLowerCase() : '';
            const correctPos = this.currentWord.PartOfSpeech ? this.currentWord.PartOfSpeech.trim().toLowerCase() : '';

            const submittedMeaning = this.userAnswer.meaning.trim().toLowerCase();
            const submittedPos = this.userAnswer.pos.trim().toLowerCase();

            this.meaningCorrect = submittedMeaning === correctMeaning;
            this.posCorrect = submittedPos === correctPos;
            
            this.isCorrect = this.meaningCorrect && this.posCorrect;
            this.resultMessage = this.isCorrect ? "PERFECT! Both answers are correct!" : "INCORRECT. Review the highlighted fields.";
            this.isAnswered = true;
        },
        nextWord() {
            this.fetchWord();
        }
    }
}
</script>

<style scoped>
.test-container { max-width: 600px; margin: 30px auto; padding: 20px; border: 1px solid #ddd; border-radius: 8px; background-color: #fff; text-align: center; }
.word-term { font-size: 2.5em; font-weight: bold; color: #4A90E2; margin-bottom: 20px; }
.instruction { font-size: 1.1em; color: #555; margin-bottom: 15px; }
form { display: flex; flex-direction: column; gap: 15px; }
.input-group { text-align: left; width: 100%; }
.input-group label { font-weight: bold; display: block; margin-bottom: 5px; color: #333; }
input[type="text"] { width: 100%; padding: 12px; border: 1px solid #ccc; border-radius: 4px; font-size: 1em; }
.submit-button, .next-button { padding: 12px 20px; font-size: 1em; border: none; border-radius: 4px; cursor: pointer; transition: background-color 0.3s; }
.submit-button { background-color: #007bff; color: white; }
.next-button { background-color: #6c757d; color: white; }
.full-width { width: 100%; }
.result-box { padding: 15px; border-radius: 4px; font-weight: bold; margin-top: 20px; }
.correct { background-color: #d4edda; color: #155724; border: 1px solid #c3e6cb; }
.incorrect { background-color: #f8d7da; color: #721c24; border: 1px solid #f5c6cb; }
.custom-button { padding: 10px 20px; border: none; border-radius: 4px; cursor: pointer; font-size: 16px; text-decoration: none; display: inline-block; }
.success-button { background-color: #5CB85C; color: white; }
</style>