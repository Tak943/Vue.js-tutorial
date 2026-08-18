<script setup>
import { ref } from 'vue'
import { reactive } from 'vue';
let toDoList = reactive([
  {
    title: "プログラミングコンテスト",
    isDone: false
  },
  {
    title: "ランニング",
    isDone: true
  },
]);

const newItemTitle = ref("");
const addItem = () => {
  if(newItemTitle.value.trim() === "") return;

  toDoList.push({
    title: newItemTitle.value,
    isDone: false
  });

  newItemTitle.value = "";
};

</script>

<template>
  <div class="todo-container">
    <div class="todo-list">
      <h1>ToDo</h1>

      <div class="todo-items">
        <!-- リストの大枠はulタグ -->
        <ul> 
          <!-- ToDoのカードはliタグ -->
          <li :class="{'done-item' : item.isDone}" v-for="(item, index) in toDoList" :key="index">
            <span>{{ item.title }}</span>
            <input type="checkbox" v-model="item.isDone"/>
          </li>
          
        </ul>
      </div>

      <form class="add-form">
        <input class="form-input" type="text" v-model="newItemTitle"/>
        <button class="add-btn" type="button" @click="addItem">追加</button>
      </form>
    </div>
  </div>
</template>

<style scoped>
/* 全体のコンテナ（任意: 画面中央に配置するため） */
.todo-container {
  display: grid;
  place-items: center;
  padding: 20px;
}

/* ToDoアプリの外枠 */
.todo-list {
  width: 400px; /* 見本に近い幅に設定 */
  border: 1px solid #4a9e9a; /* 外枠の境界線 */
  box-shadow: 2px 2px 4px rgba(74, 158, 154, 0.3); /* 見本のような影 */
  padding: 20px 30px 30px;
  background-color: #ffffff;
  font-family: sans-serif;
}

/* タイトル */
h1 {
  text-align: center;
  margin-top: 0;
  margin-bottom: 20px;
  font-size: 24px;
}

/* グレーの背景部分 */
.todo-items {
  background-color: #f0f0f0;
  padding: 20px;
  margin-bottom: 20px;
}

/* リストの大枠 */
ul {
  list-style: none; /* デフォルトの・を消す */
  padding: 0;
  margin: 0;
}

/* ToDoのカード */
li {
  background-color: #ffffff;
  border: 1px solid #e0e0e0;
  padding: 15px;
  margin-bottom: 10px;
  display: flex; /* 横並びにする */
  justify-content: space-between; /* 両端に配置する */
  align-items: center; /* 縦の中央揃え */
}

/* 最後のカードの下の余白を消す */
li:last-child {
  margin-bottom: 0;
}

/* チェックボックスを少し大きくする */
input[type="checkbox"] {
  width: 18px;
  height: 18px;
  cursor: pointer;
}

/* フォーム全体 */
.add-form {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

/* テキスト入力欄 */
.form-input {
  flex-grow: 1; /* 余った幅を全て使う */
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 4px;
  margin-right: 10px;
  font-size: 16px;
}

/* 追加ボタン */
.add-btn {
  background-color: #3b9e98; /* 見本の青緑色 */
  color: white;
  border: none;
  border-radius: 4px;
  padding: 10px 20px;
  font-size: 14px;
  cursor: pointer;
}

.add-btn:hover {
  background-color: #328782;
}

.done-item {
  background-color: #DDFFFF;
}
</style>
