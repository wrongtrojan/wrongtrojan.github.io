---
title: "并查集求解LCA"
date: 2026-12-28
draft: false
weight: 2
tags: ["并查集"]
series: ["数据结构与算法"]
series_order: 19
---

```cpp
struct DSet{
	vector<int> fore;
	
	DSet(int n){
		for(int i=0;i<n;i++){
			fore.push_back(i);
		}
	}
	
	int Find(int id){
		if(fore[id]==id) return id;
		int p=fore[id];
		int root=Find(p);
		fore[id]=root;
		return root;
	}
	
	void Union(int id1,int id2){ 
		int r1=Find(id1),r2=Find(id2);
		if(r1==r2) return;
		fore[r2]=r1;
	}
	
};

struct Node{
	int id;
	vector<Node*> children;
};


int n; // 树的节点数
Dset set(n);

int LCA(Node* root,const vector<vector<int>> &q,vector<int> &visited){
	for(auto c:root.children){
		LCA(c,q,visited);
		set.Union(root->id,c.id);
	}
	visited[root->id]=1;
	for(auto v:q[root->id]){
		if(visited[v])
			cout<<"LCA of "<<root->id<<","<<v<<" is"<<set.Find(v)<<"\n";
	}
}
```
