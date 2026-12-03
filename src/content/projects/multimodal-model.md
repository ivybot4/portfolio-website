---
stack: Python, PyTorch
---
# Vision Language Model
A vision language model can extract information from an image.

# Contrastive Learning
We basically use an text encoder and an image encoder to generate encodings of a text and it's related text.

Then, we make logits by computing the dot products of all the embeddings, and we want the dot product of an image with it's corresponding embedding to be the highest.

We use cross-entropy loss to do this.

## Cross-Entropy Loss
Next token prediction task is used to train language models.

This loss takes a vector, converts it to a distribution with softmax function, and then we compare it with a label and force the output to be equal to the label.

CLIP uses the cross-entropy loss, which uses the softmax function. This is a problem.