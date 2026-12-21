import zh from './zh-CN.js'
import {translateWith} from './engine.js'

// Keep the same index even when the visible interface is in English.
export function searchIndex(terms){
  return [...terms,...terms.map(text=>translateWith(zh,text))].join(' ').toLowerCase()
}
