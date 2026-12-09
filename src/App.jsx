import React, { useEffect, useMemo, useRef, useState } from 'react';

const TOPICS = [
 {id:'circular',name:'Circular Linked List',short:'CLL',tag:'Linked structures',icon:'↻',story:'Circular train coaches',desc:'Each coach points to the next, and the last coach loops back to the first. There is no NULL at the tail.',complexity:'Insert at head O(1) · Search O(n) · Traverse O(n)',color:'cyan'},
 {id:'sparse',name:'Sparse Matrix',short:'SM',tag:'Matrix storage',icon:'▦',story:'Smart warehouse shelves',desc:'A huge warehouse has many empty shelves. Store only occupied locations to save space.',complexity:'Triplet storage O(k) · Search O(k) · Transpose O(k)',color:'violet'},
 {id:'binary',name:'Binary Tree',short:'BT',tag:'Hierarchical data',icon:'⌘',story:'A family tree',desc:'Each person can have up to two child branches. A binary tree does not require values to be ordered.',complexity:'Traversal O(n) · Search O(n)',color:'blue'},
 {id:'bst',name:'Binary Search Tree',short:'BST',tag:'Ordered tree',icon:'⌕',story:'Library book-number arrangement',desc:'Smaller values go left and larger values go right, making search efficient when the tree is balanced.',complexity:'Average search O(log n) · Worst O(n)',color:'pink'},
 {id:'avl',name:'AVL Tree',short:'AVL',tag:'Self-balancing tree',icon:'⚖',story:'Self-balancing library shelves',desc:'After insertions and deletions, rotations keep subtree heights balanced.',complexity:'Search / insert / delete O(log n)',color:'amber'},
 {id:'traversal',name:'Tree Traversals',short:'DFS / BFS',tag:'Tree exploration',icon:'⇢',story:'Minions visiting rooms',desc:'Different routes visit the same rooms in different orders: preorder, inorder, postorder and level order.',complexity:'Every traversal O(n)',color:'green'}
];

const initialValues = {circular:[12,24,36,48],sparse:[],binary:[40,20,60,10,30,50,70],bst:[40,20,60,10,30,50,70],avl:[30,20,10,25,28,27],traversal:[40,20,60,10,30,50,70]};
const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
const node=(v)=>({value:v,left:null,right:null,height:1});
function height(n){return n?n.height:0}
function fix(n){n.height=1+Math.max(height(n.left),height(n.right));return n}
function rotateRight(y){const x=y.left,t=x.right;x.right=y;y.left=t;fix(y);return fix(x)}
function rotateLeft(x){const y=x.right,t=y.left;y.left=x;x.right=t;fix(x);return fix(y)}
function balance(n){return n?height(n.left)-height(n.right):0}
function avlInsert(root,v){if(!root)return node(v);if(v<root.value)root.left=avlInsert(root.left,v);else if(v>root.value)root.right=avlInsert(root.right,v);else return root;fix(root);const b=balance(root);if(b>1&&v<root.left.value)return rotateRight(root);if(b< -1&&v>root.right.value)return rotateLeft(root);if(b>1&&v>root.left.value){root.left=rotateLeft(root.left);return rotateRight(root)}if(b< -1&&v<root.right.value){root.right=rotateRight(root.right);return rotateLeft(root)}return root}
function minNode(n){while(n?.left)n=n.left;return n}
function avlDelete(root,v){if(!root)return null;if(v<root.value)root.left=avlDelete(root.left,v);else if(v>root.value)root.right=avlDelete(root.right,v);else{if(!root.left||!root.right)root=root.left||root.right;else{const t=minNode(root.right);root.value=t.value;root.right=avlDelete(root.right,t.value)}}if(!root)return null;fix(root);const b=balance(root);if(b>1&&balance(root.left)>=0)return rotateRight(root);if(b>1&&balance(root.left)<0){root.left=rotateLeft(root.left);return rotateRight(root)}if(b< -1&&balance(root.right)<=0)return rotateLeft(root);if(b< -1&&balance(root.right)>0){root.right=rotateRight(root.right);return rotateLeft(root)}return root}
function bstInsert(r,v){if(!r)return node(v);if(v<r.value)r.left=bstInsert(r.left,v);else if(v>r.value)r.right=bstInsert(r.right,v);fix(r);return r}
function bstDelete(r,v){if(!r)return null;if(v<r.value)r.left=bstDelete(r.left,v);else if(v>r.value)r.right=bstDelete(r.right,v);else{if(!r.left)return r.right;if(!r.right)return r.left;let t=minNode(r.right);r.value=t.value;r.right=bstDelete(r.right,t.value)}fix(r);return r}
function plainInsert(r,v){if(!r)return node(v);if(!r.left)r.left=node(v);else if(!r.right)r.right=node(v);else if(height(r.left)<=height(r.right))r.left=plainInsert(r.left,v);else r.right=plainInsert(r.right,v);fix(r);return r}
function treeSearch(r,v){if(!r)return false;return r.value===v||treeSearch(r.left,v)||treeSearch(r.right,v)}
function traversals(r){const pre=[],ino=[],post=[],level=[];function walk(n){if(!n)return;pre.push(n.value);walk(n.left);ino.push(n.value);walk(n.right);post.push(n.value)}walk(r);if(r){let q=[r];while(q.length){let n=q.shift();level.push(n.value);if(n.left)q.push(n.left);if(n.right)q.push(n.right)}}return {pre,ino,post,level}}
function cloneTree(n){return n?{...n,left:cloneTree(n.left),right:cloneTree(n.right)}:null}
function getBalanceFactors(n){const out=[];function walk(cur){if(!cur)return;walk(cur.left);out.push({value:cur.value,bf:balance(cur)});walk(cur.right)}walk(n);return out}
function buildUnbalancedTree(vals){let r=null;for(const v of vals)r=bstInsert(r,v);return r}

const TRAVERSAL_MODES = [
  { id: 'pre', label: 'Preorder (NLR)', rule: 'Visit Node → Left Subtree → Right Subtree' },
  { id: 'ino', label: 'Inorder (LNR)', rule: 'Visit Left Subtree → Node → Right Subtree' },
  { id: 'post', label: 'Postorder (LRN)', rule: 'Visit Left Subtree → Right Subtree → Node' },
  { id: 'level', label: 'Level Order (BFS)', rule: 'Visit Level by Level (Top-to-Bottom, Left-to-Right)' }
];

const AVL_ROTATION_DEMOS = {
  LL: {
    label: 'Try LL Rotation',
    title: 'LL Rotation (Left-Left)',
    values: [30, 20, 10],
    steps: () => {
      const s1 = buildUnbalancedTree([30]);
      const s2 = buildUnbalancedTree([30, 20]);
      const s3 = buildUnbalancedTree([30, 20, 10]);
      const s4 = rotateRight(cloneTree(s3));
      return [
        {
          tree: s1,
          highlight: 30,
          stepTitle: 'Step 1 of 4 — Insert 30',
          msg: 'Reset AVL tree and inserted 30 as the root node (BF = 0).'
        },
        {
          tree: s2,
          highlight: 20,
          stepTitle: 'Step 2 of 4 — Insert 20',
          msg: 'Inserted 20 to the left of 30. Node 30 now has balance factor +1 (still balanced).'
        },
        {
          tree: s3,
          highlight: 30,
          stepTitle: 'Step 3 of 4 — Unbalanced Tree (Insert 10)',
          msg: 'Inserted 10 into the left subtree of left child 20 (Left-Left case). Node 30 becomes unbalanced with BF = +2 (left height 2 − right height 0 = +2).'
        },
        {
          tree: s4,
          highlight: 20,
          stepTitle: 'Step 4 of 4 — Right Rotation on 30 (Balanced)',
          msg: 'Performed a single Right Rotation around node 30. Node 20 becomes the new root with 10 on the left and 30 on the right. All balance factors are now 0.'
        }
      ];
    }
  },
  RR: {
    label: 'Try RR Rotation',
    title: 'RR Rotation (Right-Right)',
    values: [10, 20, 30],
    steps: () => {
      const s1 = buildUnbalancedTree([10]);
      const s2 = buildUnbalancedTree([10, 20]);
      const s3 = buildUnbalancedTree([10, 20, 30]);
      const s4 = rotateLeft(cloneTree(s3));
      return [
        {
          tree: s1,
          highlight: 10,
          stepTitle: 'Step 1 of 4 — Insert 10',
          msg: 'Reset AVL tree and inserted 10 as the root node (BF = 0).'
        },
        {
          tree: s2,
          highlight: 20,
          stepTitle: 'Step 2 of 4 — Insert 20',
          msg: 'Inserted 20 to the right of 10. Node 10 now has balance factor −1 (still balanced).'
        },
        {
          tree: s3,
          highlight: 10,
          stepTitle: 'Step 3 of 4 — Unbalanced Tree (Insert 30)',
          msg: 'Inserted 30 into the right subtree of right child 20 (Right-Right case). Node 10 becomes unbalanced with BF = −2 (left height 0 − right height 2 = −2).'
        },
        {
          tree: s4,
          highlight: 20,
          stepTitle: 'Step 4 of 4 — Left Rotation on 10 (Balanced)',
          msg: 'Performed a single Left Rotation around node 10. Node 20 becomes the new root with 10 on the left and 30 on the right. All balance factors are now 0.'
        }
      ];
    }
  },
  LR: {
    label: 'Try LR Rotation',
    title: 'LR Rotation (Left-Right)',
    values: [30, 10, 20],
    steps: () => {
      const s1 = buildUnbalancedTree([30]);
      const s2 = buildUnbalancedTree([30, 10]);
      const s3 = buildUnbalancedTree([30, 10, 20]);
      const s4 = cloneTree(s3);
      s4.left = rotateLeft(s4.left);
      fix(s4);
      const s5 = rotateRight(cloneTree(s4));
      return [
        {
          tree: s1,
          highlight: 30,
          stepTitle: 'Step 1 of 5 — Insert 30',
          msg: 'Reset AVL tree and inserted 30 as the root node (BF = 0).'
        },
        {
          tree: s2,
          highlight: 10,
          stepTitle: 'Step 2 of 5 — Insert 10',
          msg: 'Inserted 10 to the left of 30. Node 30 has balance factor +1.'
        },
        {
          tree: s3,
          highlight: 30,
          stepTitle: 'Step 3 of 5 — Unbalanced Tree (Insert 20)',
          msg: 'Inserted 20 into the right subtree of left child 10 (Left-Right case). Node 30 becomes unbalanced with BF = +2 and left child 10 has BF = −1.'
        },
        {
          tree: s4,
          highlight: 10,
          stepTitle: 'Step 4 of 5 — Step 1: Left Rotation on Node 10',
          msg: 'Rotation Step 1: Performed a Left Rotation on left child 10, converting the Left-Right zig-zag into a straight Left-Left chain (30 → 20 → 10).'
        },
        {
          tree: s5,
          highlight: 20,
          stepTitle: 'Step 5 of 5 — Step 2: Right Rotation on Node 30 (Balanced)',
          msg: 'Rotation Step 2: Performed a Right Rotation on node 30. Node 20 becomes the new root with 10 on the left and 30 on the right. All balance factors are now 0.'
        }
      ];
    }
  },
  RL: {
    label: 'Try RL Rotation',
    title: 'RL Rotation (Right-Left)',
    values: [10, 30, 20],
    steps: () => {
      const s1 = buildUnbalancedTree([10]);
      const s2 = buildUnbalancedTree([10, 30]);
      const s3 = buildUnbalancedTree([10, 30, 20]);
      const s4 = cloneTree(s3);
      s4.right = rotateRight(s4.right);
      fix(s4);
      const s5 = rotateLeft(cloneTree(s4));
      return [
        {
          tree: s1,
          highlight: 10,
          stepTitle: 'Step 1 of 5 — Insert 10',
          msg: 'Reset AVL tree and inserted 10 as the root node (BF = 0).'
        },
        {
          tree: s2,
          highlight: 30,
          stepTitle: 'Step 2 of 5 — Insert 30',
          msg: 'Inserted 30 to the right of 10. Node 10 has balance factor −1.'
        },
        {
          tree: s3,
          highlight: 10,
          stepTitle: 'Step 3 of 5 — Unbalanced Tree (Insert 20)',
          msg: 'Inserted 20 into the left subtree of right child 30 (Right-Left case). Node 10 becomes unbalanced with BF = −2 and right child 30 has BF = +1.'
        },
        {
          tree: s4,
          highlight: 30,
          stepTitle: 'Step 4 of 5 — Step 1: Right Rotation on Node 30',
          msg: 'Rotation Step 1: Performed a Right Rotation on right child 30, converting the Right-Left zig-zag into a straight Right-Right chain (10 → 20 → 30).'
        },
        {
          tree: s5,
          highlight: 20,
          stepTitle: 'Step 5 of 5 — Step 2: Left Rotation on Node 10 (Balanced)',
          msg: 'Rotation Step 2: Performed a Left Rotation on node 10. Node 20 becomes the new root with 10 on the left and 30 on the right. All balance factors are now 0.'
        }
      ];
    }
  }
};

function TreeView({root,highlight,visitedSet,showBalance}){const nodes=[];function place(n,x,y,dx){if(!n)return;nodes.push({v:n.value,bf:balance(n),x,y});place(n.left,x-dx,y+76,dx/2);place(n.right,x+dx,y+76,dx/2)}place(root,360,35,150);const positions={};nodes.forEach(n=>positions[n.v]=n);const edges=[];function edge(n){if(!n)return;for(const side of ['left','right'])if(n[side]){edges.push([positions[n.value],positions[n[side].value]]);edge(n[side])}}edge(root);return <svg viewBox="0 0 720 330" className="tree-svg"><g>{edges.map(([a,b],i)=><line key={i} x1={a.x} y1={a.y+15} x2={b.x} y2={b.y-15} stroke="#42516d" strokeWidth="2.5"/>)}</g>{nodes.map((n,i)=>{const unbalanced=Math.abs(n.bf)>1;const isActive=highlight===n.v;const isVisited=!isActive&&visitedSet?.has(n.v);return <g key={i}><circle cx={n.x} cy={n.y} r="19" fill={isActive?'#f5b942':isVisited?'#204a42':unbalanced?'#4d2232':'#17243d'} stroke={isActive?'#ffe2a0':isVisited?'#61dcb1':unbalanced?'#ff7b9c':'#5c78a8'} strokeWidth="2.5"/><text x={n.x} y={n.y+5} textAnchor="middle" fill="#f4f7ff" fontSize="12" fontWeight="700">{n.v}</text>{showBalance&&<text x={n.x} y={n.y-25} textAnchor="middle" fill={unbalanced?'#ff96b0':'#8fe0c4'} fontSize="10" fontWeight="600">BF:{n.bf>0?`+${n.bf}`:n.bf}</text>}</g>})}</svg>}
function flatten(root){const out=[];function f(n){if(!n)return;out.push(n.value);f(n.left);f(n.right)}f(root);return out}
function App(){
 const [active,setActive]=useState('circular');
 const [data,setData]=useState(()=>Object.fromEntries(Object.entries(initialValues).map(([k,a])=>[k,[...a]])));
 const [matrix,setMatrix]=useState({rows:5,cols:5,items:[{r:0,c:1,v:8},{r:1,c:3,v:5},{r:2,c:2,v:9},{r:4,c:0,v:4}]});
 const [value,setValue]=useState('15'),[row,setRow]=useState('1'),[col,setCol]=useState('2'),[rows,setRows]=useState('5'),[cols,setCols]=useState('5');
 const [message,setMessage]=useState('Choose an operation to explore the structure.');
 const [history,setHistory]=useState([]),[highlight,setHighlight]=useState(null),[operation,setOperation]=useState('Insert');
 const [pseudocode,setPseudocode]=useState(false);
 const [avlDemo,setAvlDemo]=useState(null);
 const [traversalAnim,setTraversalAnim]=useState(null);
 const demoTimersRef=useRef([]);
 const clearDemoTimers=()=>{demoTimersRef.current.forEach(t=>clearTimeout(t));demoTimersRef.current=[];};
 useEffect(()=>()=>clearDemoTimers(),[]);
 const topic=TOPICS.find(t=>t.id===active);
 const values=data[active]||[];
 const isTree=['binary','bst','avl','traversal'].includes(active);
 const computedTree=useMemo(()=>{let r=null;const arr=data[active]||[];for(const v of arr)r=active==='avl'?avlInsert(r,v):active==='binary'?plainInsert(r,v):bstInsert(r,v);return r},[data,active]);
 const tree=active==='avl'&&avlDemo?avlDemo.tree:computedTree;
 const save=(next,msg,h=null)=>{clearDemoTimers();setAvlDemo(null);setTraversalAnim(null);setHistory(x=>[...x.slice(-19),{data,matrix}]);setData(d=>({...d,[active]:next}));setMessage(msg);setHighlight(h);};
 const num=()=>{const n=Number(value);if(!Number.isInteger(n)||!Number.isFinite(n))return null;return n};
 const log=(msg,h=null)=>{setMessage(msg);setHighlight(h)};
 const startTraversalDemo=(modeId)=>{
   const spec=TRAVERSAL_MODES.find(m=>m.id===modeId);
   if(!spec||!computedTree){log('The tree is empty. Insert nodes first to animate a traversal.');return}
   clearDemoTimers();
   setAvlDemo(null);
   const orders=traversals(computedTree);
   const seq=orders[modeId]||[];
   if(!seq.length)return;
   setTraversalAnim({modeId,label:spec.label,visited:[],current:null,done:false});
   seq.forEach((val,idx)=>{
     const timer=setTimeout(()=>{
       const visitedSoFar=seq.slice(0,idx+1);
       const isLast=idx===seq.length-1;
       setHighlight(val);
       setTraversalAnim({
         modeId,
         label:spec.label,
         visited:visitedSoFar,
         current:val,
         done:isLast
       });
       if(isLast){
         setMessage(`${spec.label} Complete!\nRule: ${spec.rule}\nFinal Sequence: ${visitedSoFar.join(' → ')}`);
       }else{
         setMessage(`${spec.label} — Step ${idx+1} of ${seq.length}: Visiting node ${val}.\nVisited so far: ${visitedSoFar.join(' → ')}`);
       }
     },idx*850);
     demoTimersRef.current.push(timer);
   });
 };
 const startAvlRotationDemo=(type)=>{
   const spec=AVL_ROTATION_DEMOS[type];
   if(!spec)return;
   clearDemoTimers();
   setTraversalAnim(null);
   const steps=spec.steps();
   setHistory(x=>[...x.slice(-19),{data,matrix}]);
   setData(d=>({...d,avl:[]}));
   steps.forEach((step,idx)=>{
     const timer=setTimeout(()=>{
       const isLast=idx===steps.length-1;
       const ino=traversals(step.tree).ino;
       const bfs=getBalanceFactors(step.tree).map(item=>`${item.value}(${item.bf>0?`+${item.bf}`:item.bf})`).join(', ');
       setAvlDemo({
         type,
         title:spec.title,
         stepTitle:step.stepTitle,
         tree:step.tree,
         isComplete:isLast,
         inorder:ino,
         balanceFactors:getBalanceFactors(step.tree)
       });
       setHighlight(step.highlight);
       if(isLast){
         setData(d=>({...d,avl:[...spec.values]}));
         setMessage(`${step.stepTitle}: ${step.msg}\nFinal Inorder Traversal: ${ino.join(' → ')}\nBalance Factors: ${bfs}`);
       }else{
         setMessage(`${step.stepTitle}: ${step.msg}`);
       }
     },idx*1350);
     demoTimersRef.current.push(timer);
   });
 };
 const run=(op=operation)=>{
   if(active==='sparse'){const r=Number(row),c=Number(col),v=num();if(!Number.isInteger(r)||!Number.isInteger(c)||r<0||c<0||r>=matrix.rows||c>=matrix.cols){log('Enter a valid row and column within the matrix dimensions.');return}
     const idx=matrix.items.findIndex(x=>x.r===r&&x.c===c);
     if(op==='Insert'||op==='Update'){if(v===null){log('Enter a valid integer value.');return}if(v===0){log('Zero values are not stored in a sparse matrix.');return}let items=[...matrix.items];if(idx>=0)items[idx]={r,c,v};else items.push({r,c,v});items.sort((a,b)=>a.r-b.r||a.c-b.c);setHistory(x=>[...x.slice(-19),{data,matrix}]);setMatrix({...matrix,items});log(`${idx>=0?'Updated':'Inserted'} value ${v} at row ${r}, column ${c}.`);return}
     if(op==='Delete'){if(idx<0){log('That position is already empty.');return}setHistory(x=>[...x.slice(-19),{data,matrix}]);setMatrix({...matrix,items:matrix.items.filter((_,i)=>i!==idx)});log(`Deleted the non-zero value at (${r}, ${c}).`);return}
     if(op==='Search'){log(idx>=0?`Found ${matrix.items[idx].v} at (${r}, ${c}).`:`Position (${r}, ${c}) is zero / not stored.`);return}
   }
   if(op==='Traverse'){clearDemoTimers();setAvlDemo(null);setTraversalAnim(null);if(active==='circular')log(values.length?`Circular traversal: ${[...values,values[0]].join(' → ')} → back to head.`:'The list is empty.');else if(isTree){const t=traversals(tree);log(`Preorder: ${t.pre.join(' → ')}\nInorder: ${t.ino.join(' → ')}\nPostorder: ${t.post.join(' → ')}\nLevel order: ${t.level.join(' → ')}`)}return}
   if(op==='Reverse'&&active==='circular'){clearDemoTimers();setAvlDemo(null);setTraversalAnim(null);if(!values.length){log('The list is empty.');return}const rev=[...values].reverse();save(rev,`Reversed circular list: ${rev.join(' → ')}.`);return}
   if((op==='Minimum'||op==='Maximum')&&['bst','avl'].includes(active)){clearDemoTimers();setAvlDemo(null);setTraversalAnim(null);if(!tree){log('The tree is empty.');return}let cur=tree;if(op==='Minimum'){while(cur.left)cur=cur.left;log(`Minimum value in ${active.toUpperCase()} tree is ${cur.value}.`,cur.value)}else{while(cur.right)cur=cur.right;log(`Maximum value in ${active.toUpperCase()} tree is ${cur.value}.`,cur.value)}return}
   const v=num();if(v===null){log('Enter a valid integer value first.');return}
   let arr=[...values];
   if(op==='Insert'){if(arr.includes(v)&&active!=='binary'){log('Duplicate values are not allowed in this structure.');return}arr.push(v);save(arr,`Inserted ${v}. The structure has been updated.`,v);return}
   if(op==='Delete'){if(!arr.includes(v)){log(`${v} was not found, so nothing was deleted.`);return}if(isTree){let r=cloneTree(computedTree);r=active==='avl'?avlDelete(r,v):bstDelete(r,v);arr=flatten(r);if(active==='binary')arr=arr.filter(x=>x!==v)}else arr.splice(arr.indexOf(v),1);save(arr,`Deleted ${v} and reorganized the structure where required.`,v);return}
   if(op==='Search'){clearDemoTimers();setAvlDemo(null);setTraversalAnim(null);const found=active==='binary'?treeSearch(computedTree,v):arr.includes(v);log(found?`Found ${v} in the structure.`:`${v} is not present.` ,found?v:null);return}
   if(op==='Update'){if(!arr.includes(v)){log(`${v} was not found. Select an existing value to update.`);return}const replacement=Number(prompt('Enter the replacement integer:'));if(!Number.isInteger(replacement)){log('Update cancelled or invalid replacement.');return}if(arr.includes(replacement)&&active!=='binary'){log('That value already exists. Choose a unique value.');return}arr[arr.indexOf(v)]=replacement;save(arr,`Updated ${v} to ${replacement}.`,replacement);return}
   if(op==='Transpose'&&active==='sparse'){const items=matrix.items.map(x=>({r:x.c,c:x.r,v:x.v})).sort((a,b)=>a.r-b.r||a.c-b.c);setHistory(x=>[...x.slice(-19),{data,matrix}]);setMatrix({rows:matrix.cols,cols:matrix.rows,items});setRows(String(matrix.cols));setCols(String(matrix.rows));log('Transposed the matrix by swapping every row and column index.');return}
 };
 const changeTopic=id=>{clearDemoTimers();setAvlDemo(null);setTraversalAnim(null);setActive(id);setOperation('Insert');setMessage('Choose an operation to explore the structure.');setHighlight(null)};
 const undo=()=>{clearDemoTimers();setAvlDemo(null);setTraversalAnim(null);if(!history.length){log('There is no previous operation to undo.');return}const prev=history[history.length-1];setData(prev.data);setMatrix(prev.matrix);setHistory(history.slice(0,-1));log('Last change undone.');};
 const reset=()=>{clearDemoTimers();setAvlDemo(null);setTraversalAnim(null);if(active==='sparse')setMatrix({rows:5,cols:5,items:[{r:0,c:1,v:8},{r:1,c:3,v:5},{r:2,c:2,v:9},{r:4,c:0,v:4}]});else setData(d=>({...d,[active]:[...initialValues[active]]}));setHistory([]);setHighlight(null);log('Restored the sample structure.');};
 const applyDimensions=()=>{const rr=Number(rows),cc=Number(cols);if(!Number.isInteger(rr)||!Number.isInteger(cc)||rr<1||cc<1||rr>10||cc>10){log('Dimensions must be between 1 and 10.');return}setHistory(x=>[...x.slice(-19),{data,matrix}]);setMatrix({rows:rr,cols:cc,items:matrix.items.filter(x=>x.r<rr&&x.c<cc)});log(`Matrix resized to ${rr} × ${cc}. Values outside the new dimensions were removed.`)};
 const sparseCell=(r,c)=>matrix.items.find(x=>x.r===r&&x.c===c)?.v??0;
 const treeOrders=tree?traversals(tree):{pre:[],ino:[],post:[],level:[]};
 const avlBalanceList=active==='avl'?getBalanceFactors(tree):[];
 const isTraversal=active==='traversal';
 const visitedSet=useMemo(()=>traversalAnim?new Set(traversalAnim.visited):null,[traversalAnim]);
 return <div className="app-shell">
  <aside className="sidebar"><div className="brand"><div className="brand-mark">D</div><div><b>DSA WORLD</b><small>LEARN BY DOING</small></div></div><div className="nav-label">WORKSPACE</div><button className={`nav-item ${active==='home'?'selected':''}`} onClick={()=>{clearDemoTimers();setAvlDemo(null);setTraversalAnim(null);setActive('home')}}><span>⌂</span> Overview</button><div className="nav-label">DATA STRUCTURES</div>{TOPICS.map(t=><button key={t.id} className={`nav-item ${active===t.id?'selected':''}`} onClick={()=>changeTopic(t.id)}><span>{t.icon}</span>{t.name}</button>)}<div className="sidebar-bottom"><div className="mini-card"><span className="live-dot"/> Interactive lab ready <small>All operations run locally</small></div><small className="version">DSA World · v1.0</small></div></aside>
  <main className="main">
   <header className="topbar"><div className="crumb">Workspace <span>/</span> {active==='home'?'Overview':topic?.name}</div><div className="top-actions"><span className="status"><i/> SYSTEM ONLINE</span><div className="avatar">DS</div></div></header>
   {active==='home'?<section className="content">
    <div className="hero"><div className="hero-copy"><div className="eyebrow"><span/> INTERACTIVE LEARNING ENVIRONMENT</div><h1>Understand the logic.<br/><em>See it come alive.</em></h1><p>Explore core data structures through real-world stories, live operations and visual algorithm walkthroughs.</p><button className="primary-btn" onClick={()=>changeTopic('circular')}>Enter the lab <span>↗</span></button></div><div className="hero-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="hero-node n1">12</div><div className="hero-node n2">24</div><div className="hero-node n3">36</div><div className="hero-node n4">48</div><div className="hero-core">DSA<br/><small>LAB</small></div></div></div>
    <div className="section-heading"><div><div className="eyebrow">YOUR LEARNING PATH</div><h2>Explore the modules</h2></div><span className="module-count">06 MODULES</span></div>
    <div className="topic-grid">{TOPICS.map((t,i)=><button key={t.id} className={`topic-card ${t.color}`} onClick={()=>changeTopic(t.id)}><div className="card-top"><span className="topic-icon">{t.icon}</span><span className="card-arrow">↗</span></div><span className="topic-tag">{t.tag}</span><h3>{t.name}</h3><p>{t.story}</p><div className="card-bottom"><span>OPEN MODULE</span><span>0{i+1}</span></div></button>)}</div>
    <div className="bottom-note"><span>✦</span><div><b>Learn by experimenting</b><p>Every module includes working controls, visual feedback, algorithm notes and complexity analysis. No quizzes — just hands-on learning.</p></div></div>
   </section>:<section className="content">
    <div className="module-header"><div><div className="eyebrow">MODULE / {topic.short}</div><h1>{topic.name}</h1><p>{topic.desc}</p></div><div className={`module-symbol ${topic.color}`}>{topic.icon}</div></div>
    <div className="story-banner"><div className="story-icon">✦</div><div><span>REAL-WORLD CONNECTION</span><h3>{topic.story}</h3><p>{active==='circular'?'Imagine train coaches connected in a loop. From the last coach, the route returns to the first coach.':active==='sparse'?'Imagine a warehouse with 100 shelves, but only a few contain products. Record only the occupied shelves.':active==='binary'?'Imagine a family tree where each person has at most two children. The branches show parent-child relationships.':active==='bst'?'Imagine library books arranged by ID: lower IDs go left, higher IDs go right.':active==='avl'?'Imagine library shelves that reorganize after every change so neither side becomes too tall.':'Imagine Minions visiting rooms in a building. The route changes depending on whether they visit the current room, left room or right room first.'}</p></div></div>
    <div className="workspace-grid">
     <div className="panel controls-panel"><div className="panel-heading"><div><span className="panel-kicker">CONTROL CENTER</span><h3>Operations</h3></div><span className="control-count">LIVE</span></div>
      <label className="field-label">SELECT OPERATION</label><div className="operation-grid">{(active==='sparse'?['Insert','Update','Delete','Search','Transpose']:isTraversal?['Traverse','Insert','Delete','Search']:['Insert','Delete','Search','Update','Traverse',...(active==='circular'?['Reverse']:[]),...(['bst','avl'].includes(active)?['Minimum','Maximum']:[])]).map(op=><button key={op} className={`op-btn ${operation===op?'active':''}`} onClick={()=>setOperation(op)}>{op==='Insert'?'＋':op==='Delete'?'－':op==='Search'?'⌕':op==='Update'?'✎':op==='Transpose'?'⇄':'⇢'} {op}</button>)}</div>
      {active==='sparse'?<><label className="field-label">MATRIX COORDINATES</label><div className="input-row"><div><label>Row (0-based)</label><input type="number" min="0" value={row} onChange={e=>setRow(e.target.value)}/></div><div><label>Column (0-based)</label><input type="number" min="0" value={col} onChange={e=>setCol(e.target.value)}/></div></div><label className="field-label">VALUE</label><input className="full-input" type="number" value={value} onChange={e=>setValue(e.target.value)} placeholder="Enter integer value"/></>:<><label className="field-label">{operation==='Search'||operation==='Delete'||operation==='Update'?'TARGET VALUE':'VALUE TO '+(operation==='Traverse'?'TRAVERSE':'INSERT')}</label><input className="full-input" type="number" value={value} onChange={e=>setValue(e.target.value)} placeholder="Enter an integer"/></>}
      {active==='sparse'&&operation==='Transpose'?<button className="primary-btn wide" onClick={()=>run('Transpose')}>Transpose matrix <span>↗</span></button>:<button className="primary-btn wide" onClick={()=>run()}>{operation} {active==='sparse'?'cell':'value'} <span>↗</span></button>}
      {active==='avl'&&<div className="dimension-box"><span className="field-label" style={{marginTop:0}}>AVL ROTATION DEMOS</span><div className="operation-grid">{Object.entries(AVL_ROTATION_DEMOS).map(([key,demo])=><button key={key} className={`op-btn ${avlDemo?.type===key?'active':''}`} onClick={()=>startAvlRotationDemo(key)}>↻ {demo.label}</button>)}</div></div>}
      {isTraversal&&<div className="dimension-box"><span className="field-label" style={{marginTop:0}}>ANIMATE TRAVERSAL ROUTE</span><div className="operation-grid">{TRAVERSAL_MODES.map(m=><button key={m.id} className={`op-btn ${traversalAnim?.modeId===m.id?'active':''}`} onClick={()=>startTraversalDemo(m.id)}>⇢ {m.label}</button>)}</div></div>}
      <div className="utility-row"><button onClick={undo}>↶ Undo</button><button onClick={reset}>⟲ Reset sample</button></div>
      {active==='sparse'&&<div className="dimension-box"><b>Matrix dimensions</b><div className="input-row"><div><label>Rows</label><input type="number" value={rows} onChange={e=>setRows(e.target.value)}/></div><div><label>Columns</label><input type="number" value={cols} onChange={e=>setCols(e.target.value)}/></div></div><button className="secondary-btn" onClick={applyDimensions}>Apply dimensions</button></div>}
      <div className="feedback"><span>● EXECUTION LOG</span><p>{message}</p></div>
     </div>
     <div className="panel visual-panel"><div className="panel-heading"><div><span className="panel-kicker">LIVE CANVAS</span><h3>Visualization</h3></div><span className="live-pill"><i/> LIVE</span></div>
      {active==='sparse'?<><div className="matrix-wrap"><div className="matrix-grid" style={{gridTemplateColumns:`repeat(${matrix.cols}, minmax(34px,1fr))`}}>{Array.from({length:matrix.rows*matrix.cols},(_,i)=>{const r=Math.floor(i/matrix.cols),c=i%matrix.cols,v=sparseCell(r,c);return <div key={i} className={`matrix-cell ${v?'filled':''} ${highlight===v&&v?'highlight':''}`}><small>{r},{c}</small><b>{v}</b></div>})}</div></div><div className="legend"><span><i className="filled-key"/> Non-zero value</span><span><i className="empty-key"/> Empty (zero)</span></div><div className="triplet-table"><b>3-Tuple Representation</b><div className="triplet-head"><span>Row</span><span>Column</span><span>Value</span></div>{matrix.items.length?matrix.items.map((x,i)=><div className="triplet-row" key={i}><span>{x.r}</span><span>{x.c}</span><b>{x.v}</b></div>):<p className="empty-state">No non-zero entries stored.</p>}</div><div className="stats-row"><div><b>{matrix.rows} × {matrix.cols}</b><small>Dimensions</small></div><div><b>{matrix.items.length}</b><small>Non-zero entries</small></div><div><b>{matrix.rows*matrix.cols-matrix.items.length}</b><small>Zero entries</small></div></div></>:isTree?<><TreeView root={tree} highlight={highlight} visitedSet={visitedSet} showBalance={active==='avl'}/><div className="tree-summary"><span><i className="dot-blue"/> Root: <b>{tree?.value??'—'}</b></span><span><i className="dot-purple"/> Nodes: <b>{flatten(tree).length}</b></span><span><i className="dot-amber"/> Height: <b>{height(tree)}</b></span></div>{active==='avl'&&<div className="traversal-results" style={{marginBottom:'10px'}}><div><span>{avlDemo?`${avlDemo.title} · ${avlDemo.stepTitle}`:'Inorder Traversal'}</span><b>{treeOrders.ino.join(' → ')||'—'}</b></div><div><span>Node Balance Factors (BF = H_L − H_R)</span><b>{avlBalanceList.length?avlBalanceList.map(n=>`${n.value}: ${n.bf>0?`+${n.bf}`:n.bf}`).join(' · '):'—'}</b></div></div>}{isTraversal&&<>{traversalAnim&&<div className="traversal-results" style={{marginBottom:'10px',gridTemplateColumns:'1fr'}}><div><span>{traversalAnim.label} · {traversalAnim.done?'COMPLETED ROUTE':`VISITING NODE ${traversalAnim.current}`}</span><b>{traversalAnim.visited.join(' → ')||'—'}</b></div></div>}<div className="traversal-results">{[['Preorder',treeOrders.pre],['Inorder',treeOrders.ino],['Postorder',treeOrders.post],['Level order',treeOrders.level]].map(([name,arr])=><div key={name}><span>{name}</span><b>{arr.join(' → ')||'—'}</b></div>)}</div></>}</>:<div className="linked-view">{values.length?values.map((v,i)=><React.Fragment key={`${v}-${i}`}><div className={`linked-node ${highlight===v?'focused':''}`}><b>{v}</b><small>{i===0?'HEAD':i===values.length-1?'TAIL':`NODE ${i+1}`}</small></div><div className="link-arrow">{i===values.length-1?'↻':'→'}</div></React.Fragment>):<div className="empty-state">The list is empty. Insert a value to begin.</div>}</div>}
      <div className="canvas-footer"><span>VISUAL STATE</span><span>{active==='sparse'?'SPARSE / TRIPLET':isTree?'TREE STRUCTURE':'POINTER CONNECTIONS'}</span></div>
     </div>
    </div>
    <div className="info-grid"><div className="panel info-panel"><span className="panel-kicker">ALGORITHM INSIGHT</span><h3>How it works</h3><p>{active==='circular'?'The head points to the first node. Each node stores data and a next pointer. The tail points back to the head, completing the circle.':active==='sparse'?'A sparse matrix stores only non-zero entries as (row, column, value) triplets. This avoids allocating space for every zero.':active==='binary'?'A binary tree node has at most two children: left and right. Unlike a BST, there is no ordering rule for the values.':active==='bst'?'Compare the target with the current node. Move left for a smaller value and right for a larger value until found or a null link is reached.':active==='avl'?'AVL trees maintain a balance factor of −1, 0 or +1 at every node. Rotations repair imbalance after insertion or deletion: LL (Right Rotation), RR (Left Rotation), LR (Left then Right Rotation), and RL (Right then Left Rotation).':'Preorder: node-left-right. Inorder: left-node-right. Postorder: left-right-node. Level order visits nodes breadth-first using a queue.'}</p><button className="text-btn" onClick={()=>setPseudocode(!pseudocode)}>{pseudocode?'Hide':'Show'} pseudocode <span>↗</span></button>{pseudocode&&<pre className="code-block">{active==='circular'?'TRAVERSE(head):\n  current = head\n  do:\n    visit(current.data)\n    current = current.next\n  while current != head':active==='sparse'?'STORE(r, c, value):\n  if value != 0:\n    triplets.append(r, c, value)\n  else:\n    remove existing triplet':active==='binary'?'TRAVERSE(node):\n  if node is null: return\n  visit(node)\n  TRAVERSE(node.left)\n  TRAVERSE(node.right)':active==='bst'?'SEARCH(root, key):\n  if root is null: return NOT_FOUND\n  if key == root.data: return FOUND\n  if key < root.data: search(left)\n  else: search(right)':active==='avl'?'INSERT(node, key):\n  insert using BST rule\n  update height and balance factor (BF = height(L) - height(R))\n  LL (BF > 1, key < left.key): RightRotate(node)\n  RR (BF < -1, key > right.key): LeftRotate(node)\n  LR (BF > 1, key > left.key): LeftRotate(left); RightRotate(node)\n  RL (BF < -1, key < right.key): RightRotate(right); LeftRotate(node)': 'PREORDER(node):\n  visit(node)\n  PREORDER(node.left)\n  PREORDER(node.right)'}</pre>}</div><div className="panel info-panel complexity"><span className="panel-kicker">PERFORMANCE</span><h3>Complexity reference</h3><p>{topic.complexity}</p><div className="complexity-tags"><span>Time complexity</span><span>Space depends on structure</span></div><div className="complexity-note">Actual performance depends on input size and tree shape.</div></div></div>
   </section>}
   <footer className="footer"><span>DSA WORLD</span><span>Built for interactive learning · Learn by doing</span></footer>
  </main>
 </div>
}
export default App;
