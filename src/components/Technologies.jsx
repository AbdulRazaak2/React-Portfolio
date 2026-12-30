import { FaDocker, FaLinux, FaPython } from "react-icons/fa"
import { SiArgo, SiKubernetes, SiTerraform } from "react-icons/si"
import { VscAzure, VscAzureDevops } from "react-icons/vsc"
import { motion } from "framer-motion"

const iconVariants= (duration)=>({
    initial:{y:-10},
    animate:{
        y:[10,-10],
        trasition:{
            duration: duration,
            ease:"linear",
            repeat:Infinity,
            repeatType:"reverse",
        }
    }
})

const Technologies = () => {
  return (
    <div className="pb-24">
        <motion.h2 
        whileInView={{opacity:1,y:0}}
        initial={{opacity:0,y:-100}}
        transition={{duration: 1.5}}
        className="my-20 text-center text-4xl"> Technologies</motion.h2>

        <motion.div 
        whileInView={{opacity:1,x:0}}
        initial={{opacity:0,x:-100}}
        transition={{duration: 1.5}}
        className="flex flex-wrap items-center justify-center gap-4">

        <motion.div
               initial="inital"
               animate="animate"
               variants={iconVariants(2.5)}
               title="Microsoft Azure"
               className="p-4">
                <VscAzure className="text-7xl text-sky-500" aria-label="Microsoft Azure" />
            </motion.div>

            <motion.div 
            initial="inital"
            animate="animate"
            variants={iconVariants(3)}
            title="Terraform"
            className="p-4">
                <SiTerraform className="text-7xl text-purple-500" aria-label="Terraform" />
            </motion.div>

            <motion.div 
            initial="inital"
            animate="animate"
            variants={iconVariants(5)}
            title="Azure DevOps"
            className="p-4">
                <VscAzureDevops className="text-7xl text-blue-500" aria-label="Azure DevOps" />
            </motion.div>

            <motion.div 
             initial="inital"
               animate="animate"
               variants={iconVariants(2)}
               title="Docker"
            className="p-4">
                <FaDocker className="text-7xl text-sky-400" aria-label="Docker" />
            </motion.div>

            <motion.div
             initial="inital"
               animate="animate"
               variants={iconVariants(6)}
               title="Kubernetes"
            className="p-4">
                <SiKubernetes className="text-7xl text-blue-400" aria-label="Kubernetes" />
            </motion.div>

            <motion.div 
             initial="inital"
               animate="animate"
               variants={iconVariants(4)}
               title="ArgoCD"
            className="p-4">
                <SiArgo className="text-7xl text-orange-400" aria-label="ArgoCD" />
            </motion.div>

            <motion.div 
             initial="inital"
               animate="animate"
               variants={iconVariants(3.5)}
               title="Linux"
            className="p-4">
                <FaLinux className="text-7xl text-stone-200" aria-label="Linux" />
            </motion.div>

            <motion.div 
             initial="inital"
               animate="animate"
               variants={iconVariants(4.5)}
               title="Python"
            className="p-4">
                <FaPython className="text-7xl text-yellow-400" aria-label="Python" />
            </motion.div>
        </motion.div>
    </div>
  )
}

export default Technologies