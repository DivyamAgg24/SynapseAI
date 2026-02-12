---
tags:
- sentence-transformers
- sentence-similarity
- feature-extraction
- generated_from_trainer
- dataset_size:201211
- loss:CosineSimilarityLoss
base_model: sentence-transformers/all-MiniLM-L6-v2
widget:
- source_sentence: 'HelloWorld QS config not updated when sql schema changed '
  sentences:
  - Agreed version numbering scheme for all projects nan
  - Support QUnit 1.4 QUnit 1.4 is out. Please, support it in JS Test Runner.
  - Improve project code quality Let's fill all javadoc and pass checkstyle rules.Add
    also checks on api used (animal-sniffer)
- source_sentence: jBPM Component N&N for JBT 3.3.0.M4 https://jira.jboss.org/secure/IssueNavigator.jspa?reset=true&jqlQuery=project+%3D+%2210020%22+AND+cf%5B12310143%5D+%3D+new_and_noteworthy+AND+fixVersion+%3D+%223.2.0.M2%22+++and+component+%3D+%22jbpm%22++ORDER+BY+component+ASC%2C+key+DESC
  sentences:
  - jBPM Component N&N https://jira.jboss.org/secure/IssueNavigator.jspa?reset=true&jqlQuery=project+%3D+%2210020%22+AND+cf%5B12310143%5D+%3D+new_and_noteworthy+AND+fixVersion+%3D+%223.2.0.M2%22+++and+component+%3D+%22jbpm%22++ORDER+BY+component+ASC%2C+key+DESC
  - 'Fatal Error [line 31, row 37]: Attribute "ant" bound to namespace "http://www.w3.org/2000/xmlns/"
    was already specified for element "project" There are duplicate xmlns declarations
    for ant on the project element in the plugin.jelly (e.g., xmlns:ant="jelly:ant")Removing
    one declaration fixes the fatal error'
  - Remove Weld Core dependency management from  Weld-1.x profile Since introduction
    of Weld 2.x tests, weld dependency management is in a profile activated by default.
    During release, this causes a problem since the release-profile is activated  deactivating
    weld-1.x profile and removing weld dependency management.We should find a better
    way to manage default Weld version and keep the possibility to switch to Weld
    2.x
- source_sentence: Openshift (EGit) plugins depend on EGit 1.1. they should depend
    on EGit 1.0 which is the version delivered in Indigo * org.jboss.ide.eclipse.as.egit.ui*
    org.jboss.ide.eclipse.as.egit.core* org.jboss.ide.eclipse.as.egit.testdepend on
    * org.eclipse.egit 1.1* org.eclipse.egit.core 1.1* org.eclipse.jgit 1.1*  org.eclipse.egit.ui
    1.1Since EGit was delivered in version 1.0 with indigo, we should stick to v1.0
    (and not 1.1) in JBoss Tools 3.3
  sentences:
  - 'Upgrade our target platform to include egit 1.1 The EGit projet at Eclipse released
    a new version 1.1. on the 22th of September: http://download.eclipse.org/egit/updates/We
    depend on egit for our openshift tooling in JBoss AS/Server and it would be great
    if we could code against the latest, greatest egit.'
  - Update site generation documentation When multiproject build is in place, don't
    forget to update sitedocs documentation accordingly
  - Introduce TransactionalExecutor Introduce the TransactionalExecutor interface
    and let the TransactionalThreadPoolExecutor implement it.
- source_sentence: Remoting connector configuration object model Object model that
    represents the remoting subsystem configuration schema.
  sentences:
  - Remoting connector configuration schema Domain model configuration for remoting.
  - Set up integration test environment At least test:* Numberguess example (bootstrap
    etc., bean discovery)* Binding of Manager into JNDI* Injection of @Resource
  - Java 5-ify Commons Resources Now that we are using Java 5, should we Java 5-ify
    Commons Resources - i.e. generics, varargs, etc.I think we should and have opened
    this to track the changes.
- source_sentence: CLONE - Unable to create EAP6.1 server (jbt 4.1.0.alpha1) EAP6.1
    is  detected via runtime detection but nothing happens when I click OK to create
    runtime. Also manually adding it through Runtime Enviroment -> add -> EAP6.x does
    not work.
  sentences:
  - Add Attribute, to store Pairing information, to all checked in Versions. A dialog
    prompting for the name of the pair should be displayed while checking in the project
    using Ctrl+K.
  - '[ENH] LuceneSearchService - configurable analyzer, specified by class-name. I
    wanted the ability to switch out which analyzer was being used in the Search  -
    I noticed that the LuceneSearchService was hard-coded to use the SimpleAnalyzer.So,
    I changed that to be configurable via a property file, a la:services.Search.analyzer=org.apache.lucene.analysis.standard.StandardAnalyzer-
    or - services.Search.analyzer=org.apache.lucene.analysis.SimpleAnalyzer- or -
    services.Search.analyzer=org.apache.lucene.analysis.ru.RussianAnalyzeretc.Patch
    submitted to jetspeed-dev'
  - 'Rampart ignores BootstrapPolicy settings in message exchange with WS-SecureConversation
    STS I''m running some WS-SecureConversation tests with Axis2 1.5.1 and Rampart
    1.5, and saw that Rampart is using the http://schemas.xmlsoap.org/ws/2005/02/trust
    namespace and actions for the request to the STS, along with the http://schemas.xmlsoap.org/ws/2004/08/addressing
    WS-Addressing and http://schemas.xmlsoap.org/ws/2005/02/sc WS-SecureConversation
    versions. How can I set Rampart to use the newer versions of these standards?I''m
    using WS-SecurityPolicy 1.2, and have <sp:Trust13> and <wsap:UsingAddressing xmlns="http://www.w3.org/2006/05/wsdl"/>
    tokens included in the policy, so Rampart appears to be ignoring the policy and
    just going with defaults for the request. I''ve also tried *not* specifying <wsap:UsingAddressing>,
    and Rampart still adds addressing headers in that case.I did see that there''s
    some logic in RampartMessageData to set namespace versions from properties in
    the message context, but that logic appears flawed (lines 168-178):           //Extract
    known properties from the msgCtx                     if(msgCtx.getProperty(KEY_WST_VERSION)
    != null) {               this.wstVersion = TrustUtil.getWSTVersion((String)msgCtx.getProperty(KEY_WST_VERSION));           }                     if(msgCtx.getProperty(KEY_WSSC_VERSION)
    != null) {               this.secConvVersion = TrustUtil.getWSTVersion((String)msgCtx.getProperty(KEY_WSSC_VERSION));           }Note
    that this is calling TrustUtil.getWSTVersion() for both the WS-Trust and the WS-SecureConversation
    version, so you''d have to use the WS-Trust namespaces as values of the wscVersion
    property in order for this to work. Worse, though, is that it looks like the options
    set on the original Client are not passed in to the STSClient used by Rampart
    for the STS request, so I don''t see any way of setting the properties for the
    STSClient from my application code.'
pipeline_tag: sentence-similarity
library_name: sentence-transformers
---

# SentenceTransformer based on sentence-transformers/all-MiniLM-L6-v2

This is a [sentence-transformers](https://www.SBERT.net) model finetuned from [sentence-transformers/all-MiniLM-L6-v2](https://huggingface.co/sentence-transformers/all-MiniLM-L6-v2). It maps sentences & paragraphs to a 384-dimensional dense vector space and can be used for semantic textual similarity, semantic search, paraphrase mining, text classification, clustering, and more.

## Model Details

### Model Description
- **Model Type:** Sentence Transformer
- **Base model:** [sentence-transformers/all-MiniLM-L6-v2](https://huggingface.co/sentence-transformers/all-MiniLM-L6-v2) <!-- at revision c9745ed1d9f207416be6d2e6f8de32d1f16199bf -->
- **Maximum Sequence Length:** 256 tokens
- **Output Dimensionality:** 384 dimensions
- **Similarity Function:** Cosine Similarity
<!-- - **Training Dataset:** Unknown -->
<!-- - **Language:** Unknown -->
<!-- - **License:** Unknown -->

### Model Sources

- **Documentation:** [Sentence Transformers Documentation](https://sbert.net)
- **Repository:** [Sentence Transformers on GitHub](https://github.com/UKPLab/sentence-transformers)
- **Hugging Face:** [Sentence Transformers on Hugging Face](https://huggingface.co/models?library=sentence-transformers)

### Full Model Architecture

```
SentenceTransformer(
  (0): Transformer({'max_seq_length': 256, 'do_lower_case': False}) with Transformer model: BertModel 
  (1): Pooling({'word_embedding_dimension': 384, 'pooling_mode_cls_token': False, 'pooling_mode_mean_tokens': True, 'pooling_mode_max_tokens': False, 'pooling_mode_mean_sqrt_len_tokens': False, 'pooling_mode_weightedmean_tokens': False, 'pooling_mode_lasttoken': False, 'include_prompt': True})
  (2): Normalize()
)
```

## Usage

### Direct Usage (Sentence Transformers)

First install the Sentence Transformers library:

```bash
pip install -U sentence-transformers
```

Then you can load this model and run inference.
```python
from sentence_transformers import SentenceTransformer

# Download from the 🤗 Hub
model = SentenceTransformer("sentence_transformers_model_id")
# Run inference
sentences = [
    'CLONE - Unable to create EAP6.1 server (jbt 4.1.0.alpha1) EAP6.1 is  detected via runtime detection but nothing happens when I click OK to create runtime. Also manually adding it through Runtime Enviroment -> add -> EAP6.x does not work.',
    '[ENH] LuceneSearchService - configurable analyzer, specified by class-name. I wanted the ability to switch out which analyzer was being used in the Search  - I noticed that the LuceneSearchService was hard-coded to use the SimpleAnalyzer.So, I changed that to be configurable via a property file, a la:services.Search.analyzer=org.apache.lucene.analysis.standard.StandardAnalyzer- or - services.Search.analyzer=org.apache.lucene.analysis.SimpleAnalyzer- or - services.Search.analyzer=org.apache.lucene.analysis.ru.RussianAnalyzeretc.Patch submitted to jetspeed-dev',
    'Rampart ignores BootstrapPolicy settings in message exchange with WS-SecureConversation STS I\'m running some WS-SecureConversation tests with Axis2 1.5.1 and Rampart 1.5, and saw that Rampart is using the http://schemas.xmlsoap.org/ws/2005/02/trust namespace and actions for the request to the STS, along with the http://schemas.xmlsoap.org/ws/2004/08/addressing WS-Addressing and http://schemas.xmlsoap.org/ws/2005/02/sc WS-SecureConversation versions. How can I set Rampart to use the newer versions of these standards?I\'m using WS-SecurityPolicy 1.2, and have <sp:Trust13> and <wsap:UsingAddressing xmlns="http://www.w3.org/2006/05/wsdl"/> tokens included in the policy, so Rampart appears to be ignoring the policy and just going with defaults for the request. I\'ve also tried *not* specifying <wsap:UsingAddressing>, and Rampart still adds addressing headers in that case.I did see that there\'s some logic in RampartMessageData to set namespace versions from properties in the message context, but that logic appears flawed (lines 168-178):           //Extract known properties from the msgCtx                     if(msgCtx.getProperty(KEY_WST_VERSION) != null) {               this.wstVersion = TrustUtil.getWSTVersion((String)msgCtx.getProperty(KEY_WST_VERSION));           }                     if(msgCtx.getProperty(KEY_WSSC_VERSION) != null) {               this.secConvVersion = TrustUtil.getWSTVersion((String)msgCtx.getProperty(KEY_WSSC_VERSION));           }Note that this is calling TrustUtil.getWSTVersion() for both the WS-Trust and the WS-SecureConversation version, so you\'d have to use the WS-Trust namespaces as values of the wscVersion property in order for this to work. Worse, though, is that it looks like the options set on the original Client are not passed in to the STSClient used by Rampart for the STS request, so I don\'t see any way of setting the properties for the STSClient from my application code.',
]
embeddings = model.encode(sentences)
print(embeddings.shape)
# [3, 384]

# Get the similarity scores for the embeddings
similarities = model.similarity(embeddings, embeddings)
print(similarities.shape)
# [3, 3]
```

<!--
### Direct Usage (Transformers)

<details><summary>Click to see the direct usage in Transformers</summary>

</details>
-->

<!--
### Downstream Usage (Sentence Transformers)

You can finetune this model on your own dataset.

<details><summary>Click to expand</summary>

</details>
-->

<!--
### Out-of-Scope Use

*List how the model may foreseeably be misused and address what users ought not to do with the model.*
-->

<!--
## Bias, Risks and Limitations

*What are the known or foreseeable issues stemming from this model? You could also flag here known failure cases or weaknesses of the model.*
-->

<!--
### Recommendations

*What are recommendations with respect to the foreseeable issues? For example, filtering explicit content.*
-->

## Training Details

### Training Dataset

#### Unnamed Dataset

* Size: 201,211 training samples
* Columns: <code>sentence_0</code>, <code>sentence_1</code>, and <code>label</code>
* Approximate statistics based on the first 1000 samples:
  |         | sentence_0                                                                          | sentence_1                                                                          | label                                                          |
  |:--------|:------------------------------------------------------------------------------------|:------------------------------------------------------------------------------------|:---------------------------------------------------------------|
  | type    | string                                                                              | string                                                                              | float                                                          |
  | details | <ul><li>min: 4 tokens</li><li>mean: 116.54 tokens</li><li>max: 256 tokens</li></ul> | <ul><li>min: 4 tokens</li><li>mean: 107.44 tokens</li><li>max: 256 tokens</li></ul> | <ul><li>min: 0.0</li><li>mean: 0.21</li><li>max: 1.0</li></ul> |
* Samples:
  | sentence_0                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | sentence_1                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | label            |
  |:---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|:---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|:-----------------|
  | <code>Allow JMS administered objects to be created programmatically We should allow connection factories, queues and topics to be created programmatically on the client side - this allows people to use JBM when they don't have JNDI.</code>                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | <code>XMLOutputStream.createStreamWriter(InputStream) should default to UTF-8, not platform default Unlike the input factory method that can automatically figure out encoding of the underlying stream, output writer has no easy way to detect what encoding should be used. But since XML defaults to UTF-8 if there is no external explicit definition, Woodstox should either default to UTF-8, or try to check what the start document write event hands. Both would be acceptable.Current implementation uses the platform encoding, and this is not a sensible choice.</code>                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | <code>0.0</code> |
  | <code>test for external persistence contexts </code>                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | <code>create test for Extended Persistence Context Propagation </code>                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | <code>1.0</code> |
  | <code>Error when launching geoserver When i try to strat geoserver after i have launched it from eclipse and try to reach it from my browser:Etat HTTP 500 ---------------------------------------------------------------------------------type Rapport d'exceptionmessagedescription Le serveur a rencontr une erreur interne () qui l'a empch de satisfaire la requte.exceptionjavax.servlet.ServletException: trouble parsing XML in java.io.FileReader@1aacd5f: The end-tag for element type "datastore" must end with a '>' delimiter.org.vfny.geoserver.global.GeoServerPlugIn.init(Geo ServerPlugIn.java:147)org.apache.struts.action.ActionServlet.initModuleP lugIns(ActionServlet.java:1158)org.apache.struts.action.ActionServlet.init(Action Servlet.java:473)javax.servlet.GenericServlet.init(GenericServlet.j ava:256)org.apache.catalina.valves.ErrorReportValve.invoke (ErrorReportValve.java:105)org.apache.catalina.connector.CoyoteAdapter.servic e(CoyoteAdapter.java:148)org.apache.coyote.http11.Http11Processor.proce...</code> | <code><available ...> does not work properly when not available On this machine this build.xml snippet does not work properly:  <target name="compile-only" depends="init" >    <available property="jdk.1.4.present"               classname="java.util.logging.Logger"/>    <available classname="org.apache.log4j.Category"                classpathref="compile.classpath"                property="log4j.present"/>    <available property="logkit.present"               classpathref="compile.classpath"                classname="org.apache.log.Logger"/>    <echo  message="jdk.1.4.present=${jdk.1.4.present}"/>    <echo  message="log4j.present=${log4j.present}"/>    <echo  message="logkit.present=${logkit.present}"/>It is printed ascompile-only:     [echo] jdk.1.4.present=${jdk.1.4.present}     [echo] log4j.present=${log4j.present}     [echo] logkit.present=${logkit.present}    [javac] Compiling 3 source files to/Users/ravn/net/jakarta/jakarta-commons/logging/target/classesThis is OS X 10.2.2 with a 1.3 JV...</code> | <code>0.0</code> |
* Loss: [<code>CosineSimilarityLoss</code>](https://sbert.net/docs/package_reference/sentence_transformer/losses.html#cosinesimilarityloss) with these parameters:
  ```json
  {
      "loss_fct": "torch.nn.modules.loss.MSELoss"
  }
  ```

### Training Hyperparameters
#### Non-Default Hyperparameters

- `per_device_train_batch_size`: 32
- `per_device_eval_batch_size`: 32
- `multi_dataset_batch_sampler`: round_robin

#### All Hyperparameters
<details><summary>Click to expand</summary>

- `overwrite_output_dir`: False
- `do_predict`: False
- `eval_strategy`: no
- `prediction_loss_only`: True
- `per_device_train_batch_size`: 32
- `per_device_eval_batch_size`: 32
- `per_gpu_train_batch_size`: None
- `per_gpu_eval_batch_size`: None
- `gradient_accumulation_steps`: 1
- `eval_accumulation_steps`: None
- `torch_empty_cache_steps`: None
- `learning_rate`: 5e-05
- `weight_decay`: 0.0
- `adam_beta1`: 0.9
- `adam_beta2`: 0.999
- `adam_epsilon`: 1e-08
- `max_grad_norm`: 1
- `num_train_epochs`: 3
- `max_steps`: -1
- `lr_scheduler_type`: linear
- `lr_scheduler_kwargs`: {}
- `warmup_ratio`: 0.0
- `warmup_steps`: 0
- `log_level`: passive
- `log_level_replica`: warning
- `log_on_each_node`: True
- `logging_nan_inf_filter`: True
- `save_safetensors`: True
- `save_on_each_node`: False
- `save_only_model`: False
- `restore_callback_states_from_checkpoint`: False
- `no_cuda`: False
- `use_cpu`: False
- `use_mps_device`: False
- `seed`: 42
- `data_seed`: None
- `jit_mode_eval`: False
- `use_ipex`: False
- `bf16`: False
- `fp16`: False
- `fp16_opt_level`: O1
- `half_precision_backend`: auto
- `bf16_full_eval`: False
- `fp16_full_eval`: False
- `tf32`: None
- `local_rank`: 0
- `ddp_backend`: None
- `tpu_num_cores`: None
- `tpu_metrics_debug`: False
- `debug`: []
- `dataloader_drop_last`: False
- `dataloader_num_workers`: 0
- `dataloader_prefetch_factor`: None
- `past_index`: -1
- `disable_tqdm`: False
- `remove_unused_columns`: True
- `label_names`: None
- `load_best_model_at_end`: False
- `ignore_data_skip`: False
- `fsdp`: []
- `fsdp_min_num_params`: 0
- `fsdp_config`: {'min_num_params': 0, 'xla': False, 'xla_fsdp_v2': False, 'xla_fsdp_grad_ckpt': False}
- `fsdp_transformer_layer_cls_to_wrap`: None
- `accelerator_config`: {'split_batches': False, 'dispatch_batches': None, 'even_batches': True, 'use_seedable_sampler': True, 'non_blocking': False, 'gradient_accumulation_kwargs': None}
- `deepspeed`: None
- `label_smoothing_factor`: 0.0
- `optim`: adamw_torch
- `optim_args`: None
- `adafactor`: False
- `group_by_length`: False
- `length_column_name`: length
- `ddp_find_unused_parameters`: None
- `ddp_bucket_cap_mb`: None
- `ddp_broadcast_buffers`: False
- `dataloader_pin_memory`: True
- `dataloader_persistent_workers`: False
- `skip_memory_metrics`: True
- `use_legacy_prediction_loop`: False
- `push_to_hub`: False
- `resume_from_checkpoint`: None
- `hub_model_id`: None
- `hub_strategy`: every_save
- `hub_private_repo`: None
- `hub_always_push`: False
- `gradient_checkpointing`: False
- `gradient_checkpointing_kwargs`: None
- `include_inputs_for_metrics`: False
- `include_for_metrics`: []
- `eval_do_concat_batches`: True
- `fp16_backend`: auto
- `push_to_hub_model_id`: None
- `push_to_hub_organization`: None
- `mp_parameters`: 
- `auto_find_batch_size`: False
- `full_determinism`: False
- `torchdynamo`: None
- `ray_scope`: last
- `ddp_timeout`: 1800
- `torch_compile`: False
- `torch_compile_backend`: None
- `torch_compile_mode`: None
- `include_tokens_per_second`: False
- `include_num_input_tokens_seen`: False
- `neftune_noise_alpha`: None
- `optim_target_modules`: None
- `batch_eval_metrics`: False
- `eval_on_start`: False
- `use_liger_kernel`: False
- `eval_use_gather_object`: False
- `average_tokens_across_devices`: False
- `prompts`: None
- `batch_sampler`: batch_sampler
- `multi_dataset_batch_sampler`: round_robin

</details>

### Training Logs
| Epoch  | Step | Training Loss |
|:------:|:----:|:-------------:|
| 0.1590 | 500  | 0.0115        |
| 0.3181 | 1000 | 0.0089        |
| 0.4771 | 1500 | 0.0081        |
| 0.6361 | 2000 | 0.0077        |
| 0.7952 | 2500 | 0.0074        |
| 0.9542 | 3000 | 0.0071        |
| 1.1132 | 3500 | 0.0058        |
| 1.2723 | 4000 | 0.0054        |
| 1.4313 | 4500 | 0.0055        |
| 1.5903 | 5000 | 0.0053        |
| 1.7494 | 5500 | 0.0053        |
| 1.9084 | 6000 | 0.0051        |
| 2.0674 | 6500 | 0.0045        |
| 2.2265 | 7000 | 0.004         |
| 2.3855 | 7500 | 0.0041        |
| 2.5445 | 8000 | 0.0041        |
| 2.7036 | 8500 | 0.004         |
| 2.8626 | 9000 | 0.0039        |


### Framework Versions
- Python: 3.11.13
- Sentence Transformers: 4.1.0
- Transformers: 4.52.4
- PyTorch: 2.6.0+cu124
- Accelerate: 1.8.1
- Datasets: 3.6.0
- Tokenizers: 0.21.2

## Citation

### BibTeX

#### Sentence Transformers
```bibtex
@inproceedings{reimers-2019-sentence-bert,
    title = "Sentence-BERT: Sentence Embeddings using Siamese BERT-Networks",
    author = "Reimers, Nils and Gurevych, Iryna",
    booktitle = "Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing",
    month = "11",
    year = "2019",
    publisher = "Association for Computational Linguistics",
    url = "https://arxiv.org/abs/1908.10084",
}
```

<!--
## Glossary

*Clearly define terms in order to be accessible across audiences.*
-->

<!--
## Model Card Authors

*Lists the people who create the model card, providing recognition and accountability for the detailed work that goes into its construction.*
-->

<!--
## Model Card Contact

*Provides a way for people who have updates to the Model Card, suggestions, or questions, to contact the Model Card authors.*
-->