import { ZxcvbnFactory } from "@zxcvbn-ts/core";
import * as common from "@zxcvbn-ts/language-common";
import * as en from "@zxcvbn-ts/language-en";
const options = {
  translations: en.translations, //Тексты рекомендаций
  graphs: common.adjacencyGraphs, //Связь между клавишами клавиатуры
  dictionary: { //Spread словари известных слов и шаблонов
    ...common.dictionary,
    ...en.dictionary,
  },
};
const zxcvbn = new ZxcvbnFactory(options);//Создание экземпляра анализатора на основе объекта настроек
export function getPasswordScore(password:string):number{
     const result = zxcvbn.check(password); //Передаем пароль на проверку анализатору
     return result.score; //Выводим оценку
}