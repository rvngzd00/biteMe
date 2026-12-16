export const source = (id,size,format='webp') => '/images/'+id+'-'+size+'.'+format
export const sources = (id, format) => source(id,768,format)+' 768w, '+source(id,1536,format)+' 1536w'
export const sizes = '(max-width: 959px) 94vw, 48vw'
