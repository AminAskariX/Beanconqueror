#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

// Validate locale shape and runtime-sensitive markup; partial drafts are opt-in.
export function validateTranslation(source,target,{allowPartial=false}={}){
 const errors=[],missing=[];let total=0,translated=0;
 const kind=v=>Array.isArray(v)?"array":v===null?"null":typeof v;
 const count=v=>kind(v)==="object"||kind(v)==="array"?Object.values(v).reduce((n,item)=>n+count(item),0):1;
 const placeholders=s=>Array.from(s.matchAll(/\{\{\s*([^{}]+?)\s*\}\}/g),m=>m[1]).sort();
 const tags=s=>s.match(/<\/?[A-Za-z][^>]*>/g)||[];
 const same=(x,y)=>JSON.stringify(x)===JSON.stringify(y);
 function walk(src,dst,path,present){
  if(!present){missing.push(path);total+=count(src);return;}
  if(kind(src)!==kind(dst)){errors.push(`${path}: expected ${kind(src)}, found ${kind(dst)}`);total+=count(src);return;}
  if(kind(src)==="object"||kind(src)==="array"){
   if(Array.isArray(src)&&dst.length!==src.length)errors.push(`${path}: array length mismatch`);
   for(const k of Object.keys(src))walk(src[k],dst[k],Array.isArray(src)?`${path}[${k}]`:`${path}.${k}`,Object.hasOwn(dst,k));
   for(const k of Object.keys(dst))if(!Object.hasOwn(src,k))errors.push(`${path}: unexpected key ${k}`);
   return;
  }
  total++;
  if(typeof src==="string"){
   if(src.trim()&&!dst.trim()){errors.push(`${path}: empty translation`);return;}
   if(!same(placeholders(src),placeholders(dst)))errors.push(`${path}: interpolation mismatch`);
   if(!same(tags(src),tags(dst)))errors.push(`${path}: HTML tag sequence mismatch`);
  }else if(!same(src,dst))errors.push(`${path}: non-string value changed`);
  translated++;
 }
 walk(source,target,"$",true);
 return {total,translated,missing,errors,ok:errors.length===0&&(allowPartial||missing.length===0)};
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const args = process.argv.slice(2);
  const files = args.filter(arg => arg !== '--allow-partial');
  if (files.length !== 2) {
    console.error('Usage: node tools/validate-locale.mjs <source.json> <target.json> [--allow-partial]');
    process.exitCode = 2;
  } else {
    try {
      const [source, target] = files.map(file => JSON.parse(readFileSync(file, 'utf8')));
      const result = validateTranslation(source, target, { allowPartial: args.includes('--allow-partial') });
      console.log(`Validated ${result.translated}/${result.total} leaf values`);
      for (const error of result.errors) console.error(error);
      for (const missing of result.missing) console.log(`Missing: ${missing}`);
      process.exitCode = result.ok ? 0 : 1;
    } catch (error) {
      console.error(error.message);
      process.exitCode = 2;
    }
  }
}
