import chromadb
from collections import defaultdict

client = chromadb.HttpClient(host="localhost", port=8000)

collection = client.get_collection("agentos_rag")

data = collection.get(
    include=["documents", "metadatas"]
)

ids = data["ids"]
documents = data["documents"]
metadatas = data["metadatas"]

seen = set()
duplicates = []

for i, doc in enumerate(documents):
    metadata = metadatas[i] or {}

    key = (
        metadata.get("document_name"),
        metadata.get("page"),
        metadata.get("chunk_index"),
        doc
    )

    if key in seen:
        duplicates.append(ids[i])
    else:
        seen.add(key)

print("Total chunks:", len(ids))
print("Duplicate chunks found:", len(duplicates))

if duplicates:
    collection.delete(ids=duplicates)
    print("Deleted:", len(duplicates))
else:
    print("No duplicates found.")

print("Final collection count:", collection.count())