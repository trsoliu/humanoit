import {translate,useLocale} from './engine.js'
import {base,loadLocale,preferredLocale} from './locales.js'
import {pref,setPref} from '../preferences.js'
import './locale.css'

export function sourceText(element){
  const text=element.firstChild
  const entry=text&&translations.get(text)?.get('text')
  return entry&&text.data===entry.rendered?entry.source:element.textContent
}

const attributes=['title','placeholder','aria-label','alt']
const skip='script,style,code,pre,textarea,svg,canvas,[contenteditable],[translate=no],.pg-project-tab-name,.pg-project-option,.pg-welcome-project-copy,.pg-welcome-project-icon'
const translations=new WeakMap()
let language=base,observer

// Retain the original string per node, including when a live status is replaced.
// Values, event handlers, shortcut keys and project state are never rebound.
function localize(node,key,raw,set){
  const saved=translations.get(node)
  const last=saved?.get(key)
  // A node still showing an earlier translation is rendered again from its source.
  const source=last&&raw===last.rendered?last.source:raw
  const rendered=source?(language===base?source:translate(source)):''
  if(rendered===raw||!rendered){
    // Never write an identical value: the observer would fire again and loop.
    // Keep the mapping while the node still shows a translation of its source.
    if(last&&raw!==last.rendered)saved.delete(key)
    return
  }
  const record=saved||new Map()
  record.set(key,{source,rendered})
  translations.set(node,record)
  set(rendered)
}
function attribute(el,name){
  // Legacy controls also use these labels as selectors.
  const raw=el.getAttribute(name)
  if(name==='aria-label'&&['Eyes tools','Seam break length percent'].includes(raw))return
  localize(el,name,raw,value=>el.setAttribute(name,value))
}
function walk(node){
  if(node.nodeType===3){
    localize(node,'text',node.data,value=>{node.data=value})
    return
  }
  if(node.nodeType!==1||node.matches(skip))return
  if(node.matches('option:not([value])'))return
  for(const name of attributes)if(node.hasAttribute(name))attribute(node,name)
  for(let child=node.firstChild;child;child=child.nextSibling)walk(child)
}
function update(records){
  for(const record of records){
    const el=record.target.nodeType===3?record.target.parentElement:record.target
    if(!el?.isConnected||el.closest(skip)||el.matches('option:not([value])'))continue
    if(record.type==='attributes')attribute(el,record.attributeName)
    else if(record.type==='characterData')walk(record.target)
    else for(const node of record.addedNodes)if(node.isConnected)walk(node)
  }
}
function apply(definition){
  observer?.disconnect()
  useLocale(definition)
  language=definition.id
  document.documentElement.lang=definition.id
  for(const button of document.querySelectorAll('.editor-language'))paint(button)
  walk(document.body)
  if(language!==base){
    observer??=new MutationObserver(update)
    observer.observe(document.body,{childList:true,subtree:true,characterData:true,attributeFilter:attributes})
  }
}
export async function initLocale(){
  const requested=new URLSearchParams(location.search).get('lang')
  // Respect choices saved by earlier Chinese releases before falling back to Chinese.
  let legacy
  try{legacy=localStorage.getItem('humanoit.editor.language')}catch{}
  apply(await loadLocale(preferredLocale(requested,pref('language'),legacy,'zh-CN')))
}
export function currentLanguage(){return language}
export function applyLanguage(definition){
  apply(definition)
  // A saved choice must win over a stale ?lang= link on the next reload.
  const url=new URL(location.href)
  if(url.searchParams.has('lang')){
    url.searchParams.delete('lang')
    history.replaceState(history.state,'',url)
  }
}

function paint(button){
  const zh=language==='zh-CN'
  button.textContent=zh?'EN':'中文'
  button.lang=zh?'en':'zh-CN'
  button.title=zh?'Switch to English':'切换到简体中文'
  button.setAttribute('aria-label',button.title)
}
export function languageButton(){
  const button=document.createElement('button')
  button.className='editor-language'
  button.type='button'
  button.translate=false
  paint(button)
  button.onclick=async()=>{
    const next=language==='zh-CN'?'en':'zh-CN'
    applyLanguage(await loadLocale(next))
    setPref('language',next)
  }
  return button
}
